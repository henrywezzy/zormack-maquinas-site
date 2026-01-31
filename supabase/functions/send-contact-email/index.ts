import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient, SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  escapeHtml,
  getClientIp,
  isValidEmail,
  getCorsHeaders,
  createErrorResponse,
  createSuccessResponse,
  logError,
  isValidLength,
  isValidCsrfToken,
} from "../_shared/utils.ts";

const RESEND_API_URL = "https://api.resend.com/emails";

// Configurações de rate limiting
const RATE_LIMIT_WINDOW_MINUTES = 60;
const RATE_LIMIT_MAX_REQUESTS = 10;

interface ContactRequest {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  _csrf?: string;
}

interface RateLimitRecord {
  id: string;
  identifier: string;
  endpoint: string;
  request_count: number;
  window_start: string;
}

async function checkRateLimit(
  supabase: SupabaseClient,
  identifier: string,
  endpoint: string
): Promise<{ allowed: boolean; remaining: number; resetAt: Date }> {
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000);
  
  const { data: existing } = await supabase
    .from("rate_limits")
    .select("*")
    .eq("identifier", identifier)
    .eq("endpoint", endpoint)
    .gte("window_start", windowStart.toISOString())
    .single();
  
  const record = existing as RateLimitRecord | null;
  
  if (record) {
    if (record.request_count >= RATE_LIMIT_MAX_REQUESTS) {
      const resetAt = new Date(new Date(record.window_start).getTime() + RATE_LIMIT_WINDOW_MINUTES * 60 * 1000);
      return { allowed: false, remaining: 0, resetAt };
    }
    
    await supabase
      .from("rate_limits")
      .update({ request_count: record.request_count + 1 })
      .eq("id", record.id);
    
    const resetAt = new Date(new Date(record.window_start).getTime() + RATE_LIMIT_WINDOW_MINUTES * 60 * 1000);
    return { 
      allowed: true, 
      remaining: RATE_LIMIT_MAX_REQUESTS - record.request_count - 1,
      resetAt 
    };
  }
  
  await supabase
    .from("rate_limits")
    .upsert({
      identifier,
      endpoint,
      request_count: 1,
      window_start: new Date().toISOString()
    }, { onConflict: "identifier,endpoint" });
  
  return { 
    allowed: true, 
    remaining: RATE_LIMIT_MAX_REQUESTS - 1,
    resetAt: new Date(Date.now() + RATE_LIMIT_WINDOW_MINUTES * 60 * 1000)
  };
}

async function logContactSubmission(
  supabase: SupabaseClient,
  data: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    message: string;
    ipAddress: string;
    userAgent: string;
    status: string;
    errorMessage?: string;
  }
) {
  try {
    await supabase.from("contact_submissions_log").insert({
      sender_name: data.name,
      sender_email: data.email,
      sender_phone: data.phone || null,
      sender_company: data.company || null,
      message: data.message,
      ip_address: data.ipAddress,
      user_agent: data.userAgent,
      status: data.status,
      error_message: data.errorMessage || null
    });
  } catch (error) {
    console.error("Erro ao registrar log de auditoria:", error);
  }
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: getCorsHeaders() });
  }

  const clientIp = getClientIp(req);
  const userAgent = req.headers.get("user-agent") || "unknown";

  try {
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) throw new Error("RESEND_API_KEY não está configurada");

    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error("Configuração do Supabase não encontrada");

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Verificar rate limit
    const rateLimitResult = await checkRateLimit(supabase, clientIp, "send-contact-email");
    
    if (!rateLimitResult.allowed) {
      logError('send-contact-email', `Rate limit excedido para IP: ${clientIp}`, Deno.env.get("DENO_ENV") === 'development');
      return new Response(
        JSON.stringify({ 
          error: "Muitas tentativas. Tente novamente mais tarde.",
          retryAfter: Math.ceil((rateLimitResult.resetAt.getTime() - Date.now()) / 1000)
        }),
        { 
          status: 429, 
          headers: { 
            "Content-Type": "application/json",
            "Retry-After": String(Math.ceil((rateLimitResult.resetAt.getTime() - Date.now()) / 1000)),
            ...getCorsHeaders()
          } 
        }
      );
    }

    const { name, company, email, phone, message, _csrf }: ContactRequest = await req.json();

    // CSRF token validation
    const headerCsrfToken = req.headers.get("X-CSRF-Token");
    if (!isValidCsrfToken(_csrf, headerCsrfToken)) {
      logError('send-contact-email', 'Invalid CSRF token', Deno.env.get("DENO_ENV") === 'development');
      return createErrorResponse(
        "Requisição inválida. Token de segurança ausente ou inválido.",
        403,
        getCorsHeaders()
      );
    }

    // Validação básica
    if (!name || !email || !message) {
      await logContactSubmission(supabase, {
        name: name || "N/A", email: email || "N/A", phone, company,
        message: message || "N/A", ipAddress: clientIp, userAgent,
        status: "failed", errorMessage: "Campos obrigatórios não preenchidos"
      });
      return createErrorResponse(
        "Campos obrigatórios não preenchidos",
        400,
        getCorsHeaders()
      );
    }

    // Validação de email
    if (!isValidEmail(email)) {
      await logContactSubmission(supabase, {
        name, email, phone, company, message,
        ipAddress: clientIp, userAgent,
        status: "failed", errorMessage: "Email inválido"
      });
      return createErrorResponse(
        "Email inválido",
        400,
        getCorsHeaders()
      );
    }

    // Validação de tamanho
    if (!isValidLength(name, 1, 100) || 
        !isValidLength(email, 1, 255) || 
        !isValidLength(message, 1, 5000) ||
        (phone && !isValidLength(phone, 1, 30)) ||
        (company && !isValidLength(company, 1, 100))) {
      await logContactSubmission(supabase, {
        name: name.substring(0, 100), email: email.substring(0, 255),
        phone: phone?.substring(0, 30), company: company?.substring(0, 100),
        message: message.substring(0, 100),
        ipAddress: clientIp, userAgent,
        status: "failed", errorMessage: "Campos excedem tamanho máximo"
      });
      return createErrorResponse(
        "Um ou mais campos excedem o tamanho máximo permitido",
        400,
        getCorsHeaders()
      );
    }

    // Enviar email
    const emailPayload = {
      from: "Zormack Site <noreply@zormack.com.br>",
      to: ["contato@zormack.com.br"],
      reply_to: email,
      subject: `Novo contato do site: ${escapeHtml(name)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1A1A1A; padding: 20px; text-align: center;">
            <h1 style="color: #FFC107; margin: 0;">Novo Contato do Site</h1>
          </div>
          <div style="padding: 30px; background-color: #f5f5f5;">
            <h2 style="color: #1A1A1A; border-bottom: 2px solid #FFC107; padding-bottom: 10px;">Dados do Contato</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 10px 0; font-weight: bold; color: #333; width: 120px;">Nome:</td><td style="padding: 10px 0; color: #555;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding: 10px 0; font-weight: bold; color: #333;">Empresa:</td><td style="padding: 10px 0; color: #555;">${escapeHtml(company) || "Não informado"}</td></tr>
              <tr><td style="padding: 10px 0; font-weight: bold; color: #333;">Email:</td><td style="padding: 10px 0; color: #555;"><a href="mailto:${escapeHtml(email)}" style="color: #1A1A1A;">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding: 10px 0; font-weight: bold; color: #333;">Telefone:</td><td style="padding: 10px 0; color: #555;">${escapeHtml(phone) || "Não informado"}</td></tr>
            </table>
            <h3 style="color: #1A1A1A; border-bottom: 2px solid #FFC107; padding-bottom: 10px; margin-top: 30px;">Mensagem</h3>
            <p style="color: #555; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
          <div style="background-color: #1A1A1A; padding: 15px; text-align: center;">
            <p style="color: #888; margin: 0; font-size: 12px;">Este email foi enviado automaticamente através do formulário de contato do site Zormack.</p>
          </div>
        </div>
      `,
    };

    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: { "Authorization": `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(emailPayload),
    });

    const responseData = await response.json();

    if (!response.ok) {
      logError('send-contact-email', `Resend API error: ${JSON.stringify(responseData)}`, Deno.env.get("DENO_ENV") === 'development');
      await logContactSubmission(supabase, {
        name, email, phone, company, message,
        ipAddress: clientIp, userAgent,
        status: "failed", errorMessage: `Resend API error: ${JSON.stringify(responseData)}`
      });
      throw new Error(`Resend API error: ${JSON.stringify(responseData)}`);
    }

    // Log de sucesso (não expor detalhes)
    if (Deno.env.get("DENO_ENV") === 'development') {
      console.log("Email enviado com sucesso:", responseData.id || 'success');
    }

    await logContactSubmission(supabase, {
      name, email, phone, company, message,
      ipAddress: clientIp, userAgent, status: "sent"
    });

    return createSuccessResponse(
      { message: "Mensagem enviada com sucesso" },
      200,
      getCorsHeaders()
    );
  } catch (error: unknown) {
    const isDevelopment = Deno.env.get("DENO_ENV") === 'development';
    
    logError('send-contact-email', error, isDevelopment);

    return createErrorResponse(
      "Falha ao enviar mensagem. Tente novamente mais tarde.",
      500,
      getCorsHeaders()
    );
  }
};

serve(handler);
