-- Documentação: A tabela rate_limits é gerenciada exclusivamente via service role nas edge functions
-- RLS está habilitado mas nenhuma política pública é necessária pois:
-- 1. Edge functions usam SUPABASE_SERVICE_ROLE_KEY que bypassa RLS
-- 2. Clientes públicos não devem ter acesso direto a esta tabela

-- Adiciona comentário na tabela para documentação
COMMENT ON TABLE public.rate_limits IS 'Controle de rate limiting para formulários. Acesso exclusivo via service role em edge functions. Clientes públicos não têm acesso.';

-- Política restritiva: negar todo acesso público (documentação explícita)
CREATE POLICY "No public access - service role only"
ON public.rate_limits
FOR ALL
USING (false)
WITH CHECK (false);