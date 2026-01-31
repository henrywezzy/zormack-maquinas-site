import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

interface TranslationRequest {
  texts: {
    key: string;
    value: string;
  }[];
  contentType: 'product' | 'category' | 'menu' | 'content' | 'portfolio';
}

interface TranslationResponse {
  translations: {
    key: string;
    en: string;
    es: string;
    fr: string;
  }[];
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { texts, contentType } = await req.json() as TranslationRequest;
    
    if (!texts || texts.length === 0) {
      return new Response(
        JSON.stringify({ error: 'No texts provided for translation' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not configured');
    }

    // Build context based on content type
    const contextMap = {
      product: 'industrial machinery and equipment for wood processing, furniture manufacturing, and fiber post production',
      category: 'product categories for industrial machinery',
      menu: 'website navigation menu items',
      content: 'general website content for an industrial machinery company',
      portfolio: 'portfolio items showcasing industrial projects and machinery'
    };

    const context = contextMap[contentType] || 'general content';

    // Build the texts to translate
    const textsToTranslate = texts.map(t => `[${t.key}]: ${t.value}`).join('\n');

    const systemPrompt = `You are a professional translator specializing in ${context}. 
Translate the following Portuguese (Brazilian) texts to English, Spanish, and French.
Maintain technical accuracy and industry-specific terminology.
Return ONLY a valid JSON array with no additional text or markdown.

Each object must have:
- "key": the original key identifier
- "en": English translation
- "es": Spanish translation  
- "fr": French translation

Important:
- Keep proper nouns, brand names, and technical model names unchanged
- Use appropriate industry terminology for each language
- Maintain the same tone and formality level`;

    const userPrompt = `Translate these texts from Portuguese to English, Spanish, and French:

${textsToTranslate}

Return the translations as a JSON array.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required. Please add credits to your account.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('No content in AI response');
    }

    // Parse the JSON response - handle potential markdown code blocks
    let translations;
    try {
      // Remove markdown code blocks if present
      let cleanContent = content.trim();
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.slice(7);
      } else if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.slice(3);
      }
      if (cleanContent.endsWith('```')) {
        cleanContent = cleanContent.slice(0, -3);
      }
      translations = JSON.parse(cleanContent.trim());
    } catch (parseError) {
      console.error('Failed to parse AI response:', content);
      throw new Error('Failed to parse translation response');
    }

    return new Response(
      JSON.stringify({ translations } as TranslationResponse),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Translation error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Translation failed' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
