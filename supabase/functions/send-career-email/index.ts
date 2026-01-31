// @deno-types="https://deno.land/std@0.190.0/http/server.ts"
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
const RATE_LIMIT_WINDOW_MINUTES = 60; // Janela de 1 hora
const RATE_LIMIT_MAX_REQUESTS = 5; // Máximo 5 candidaturas por hora por IP

interface CareerRequest {
  name: string;
  email: string;
  phone: string;
  area: string;
  message?: string;
  resumeFileName: string;
  resumePath: string;
  _csrf?: string;
}

interface RateLimitRecord {
  id: string;
  identifier: string;
  endpoint: string;
  request_count: number;
  window_start: string;
}

// Função para verificar e atualizar rate limit
async function checkRateLimit(
  supabase: SupabaseClient,
  identifier: string,
  endpoint: string
): Promise<{ allowed: boolean; remaining: number; resetAt: Date }> {
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000);
  
  // Buscar registro existente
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
    
    // Incrementar contador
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
  
  // Criar novo registro
  await supabase
    .from("rate_limits")
    .upsert({
      identifier,
      endpoint,
      request_count: 1,
      window_start: new Date().toISOString()
    }, {
      onConflict: "identifier,endpoint"
    });
  
  return { 
    allowed: true, 
    remaining: RATE_LIMIT_MAX_REQUESTS - 1,
    resetAt: new Date(Date.now() + RATE_LIMIT_WINDOW_MINUTES * 60 * 1000)
  };
}

// Função para registrar log de auditoria
async function logCareerSubmission(
  supabase: SupabaseClient,
  data: {
    name: string;
    email: string;
    phone: string;
    area: string;
    message?: string;
    resumePath: string;
    resumeFileName: string;
    ipAddress: string;
    userAgent: string;
    status: string;
    errorMessage?: string;
  }
) {
  try {
    await supabase.from("career_submissions_log").insert({
      candidate_name: data.name,
      candidate_email: data.email,
      candidate_phone: data.phone,
      area_of_interest: data.area,
      message: data.message || null,
      resume_path: data.resumePath,
      resume_filename: data.resumeFileName,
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
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY não está configurada");
    }

    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error("Configuração do Supabase não encontrada");
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Verificar rate limit
    const rateLimitResult = await checkRateLimit(supabase, clientIp, "send-career-email");
    
    if (!rateLimitResult.allowed) {
      logError('send-career-email', `Rate limit excedido para IP: ${clientIp}`, Deno.env.get("DENO_ENV") === 'development');
      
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

    const { name, email, phone, area, message, resumeFileName, resumePath, _csrf }: CareerRequest = await req.json();

    // CSRF token validation
    const headerCsrfToken = req.headers.get("X-CSRF-Token");
    if (!isValidCsrfToken(_csrf, headerCsrfToken)) {
      logError('send-career-email', 'Invalid CSRF token', Deno.env.get("DENO_ENV") === 'development');
      return createErrorResponse(
        "Requisição inválida. Token de segurança ausente ou inválido.",
        403,
        getCorsHeaders()
      );
    }

    // Validação básica
    if (!name || !email || !phone || !area || !resumePath) {
      await logCareerSubmission(supabase, {
        name: name || "N/A",
        email: email || "N/A",
        phone: phone || "N/A",
        area: area || "N/A",
        resumePath: resumePath || "N/A",
        resumeFileName: resumeFileName || "N/A",
        ipAddress: clientIp,
        userAgent,
        status: "failed",
        errorMessage: "Campos obrigatórios não preenchidos"
      });

      return createErrorResponse(
        "Campos obrigatórios não preenchidos",
        400,
        getCorsHeaders()
      );
    }

    // Validação de email
    if (!isValidEmail(email)) {
      await logCareerSubmission(supabase, {
        name, email, phone, area, message,
        resumePath, resumeFileName,
        ipAddress: clientIp, userAgent,
        status: "failed",
        errorMessage: "Email inválido"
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
        !isValidLength(phone, 1, 30) || 
        !isValidLength(area, 1, 100) || 
        (message && !isValidLength(message, 1, 5000))) {
      await logCareerSubmission(supabase, {
        name: name.substring(0, 100),
        email: email.substring(0, 255),
        phone: phone.substring(0, 30),
        area: area.substring(0, 100),
        message: message?.substring(0, 100),
        resumePath, resumeFileName,
        ipAddress: clientIp, userAgent,
        status: "failed",
        errorMessage: "Campos excedem tamanho máximo"
      });

      return createErrorResponse(
        "Um ou mais campos excedem o tamanho máximo permitido",
        400,
        getCorsHeaders()
      );
    }

    // Gerar URL assinada para download do currículo
    const { data: signedUrlData, error: signedUrlError } = await supabase
      .storage
      .from("curriculos")
      .createSignedUrl(resumePath, 60 * 60 * 24 * 7);

    if (signedUrlError) {
      console.error("Erro ao gerar URL assinada:", signedUrlError);
      
      await logCareerSubmission(supabase, {
        name, email, phone, area, message,
        resumePath, resumeFileName,
        ipAddress: clientIp, userAgent,
        status: "failed",
        errorMessage: `Erro ao processar currículo: ${signedUrlError.message}`
      });

      throw new Error("Erro ao processar currículo");
    }

    const resumeDownloadUrl = signedUrlData.signedUrl;

    // Enviar email para RH
    const emailPayload = {
      from: "Zormack Site <noreply@zormack.com.br>",
      to: ["rh@zormack.com.br"],
      reply_to: email,
      subject: `Nova Candidatura: ${escapeHtml(name)} - ${escapeHtml(area)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1A1A1A; padding: 20px; text-align: center;">
            <h1 style="color: #FFC107; margin: 0;">Nova Candidatura - Trabalhe Conosco</h1>
          </div>
          
          <div style="padding: 30px; background-color: #f5f5f5;">
            <h2 style="color: #1A1A1A; border-bottom: 2px solid #FFC107; padding-bottom: 10px;">
              Dados do Candidato
            </h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #333; width: 140px;">Nome:</td>
                <td style="padding: 10px 0; color: #555;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #333;">Email:</td>
                <td style="padding: 10px 0; color: #555;">
                  <a href="mailto:${escapeHtml(email)}" style="color: #1A1A1A;">${escapeHtml(email)}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #333;">Telefone:</td>
                <td style="padding: 10px 0; color: #555;">${escapeHtml(phone)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #333;">Área de Interesse:</td>
                <td style="padding: 10px 0; color: #555;">${escapeHtml(area)}</td>
              </tr>
            </table>

            ${message ? `
              <h3 style="color: #1A1A1A; border-bottom: 2px solid #FFC107; padding-bottom: 10px; margin-top: 30px;">
                Mensagem
              </h3>
              <p style="color: #555; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
            ` : ''}
            
            <div style="margin-top: 30px; padding: 20px; background-color: #fff; border-radius: 8px; border: 1px solid #ddd;">
              <h3 style="color: #1A1A1A; margin: 0 0 15px 0;">
                📎 Currículo Anexado
              </h3>
              <p style="margin: 0 0 10px 0; color: #555;">
                <strong>Arquivo:</strong> ${escapeHtml(resumeFileName)}
              </p>
              <a 
                href="${resumeDownloadUrl}" 
                style="display: inline-block; background-color: #FFC107; color: #1A1A1A; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;"
              >
                Baixar Currículo
              </a>
              <p style="margin: 15px 0 0 0; color: #888; font-size: 12px;">
                Este link é válido por 7 dias.
              </p>
            </div>
          </div>
          
          <div style="background-color: #1A1A1A; padding: 15px; text-align: center;">
            <p style="color: #888; margin: 0; font-size: 12px;">
              Este email foi enviado automaticamente através do formulário "Trabalhe Conosco" do site Zormack.
            </p>
            <p style="color: #888; margin: 5px 0 0 0; font-size: 12px;">
              Para responder ao candidato, basta clicar em "Responder" neste email.
            </p>
          </div>
        </div>
      `,
    };

    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    const responseData = await response.json();

    if (!response.ok) {
      logError('send-career-email', `Resend API error: ${JSON.stringify(responseData)}`, Deno.env.get("DENO_ENV") === 'development');
      
      await logCareerSubmission(supabase, {
        name, email, phone, area, message,
        resumePath, resumeFileName,
        ipAddress: clientIp, userAgent,
        status: "failed",
        errorMessage: `API error: ${response.status}`
      });

      throw new Error(`Email API error`);
    }

    // Log de sucesso (não expor detalhes)
    if (Deno.env.get("DENO_ENV") === 'development') {
      console.log("Email de candidatura enviado:", responseData.id || 'success');
    }

    // Registrar log de sucesso
    await logCareerSubmission(supabase, {
      name, email, phone, area, message,
      resumePath, resumeFileName,
      ipAddress: clientIp, userAgent,
      status: "sent"
    });

    return createSuccessResponse(
      { 
        message: "Candidatura enviada com sucesso",
        remaining: rateLimitResult.remaining
      },
      200,
      getCorsHeaders()
    );
  } catch (error: unknown) {
    const isDevelopment = Deno.env.get("DENO_ENV") === 'development';
    logError('send-career-email', error, isDevelopment);
    
    return createErrorResponse(
      "Falha ao enviar candidatura. Tente novamente mais tarde.",
      500,
      getCorsHeaders()
    );
  }
};

serve(handler);
