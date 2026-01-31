-- Tabela para rate limiting
CREATE TABLE public.rate_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  identifier text NOT NULL,
  endpoint text NOT NULL,
  request_count integer DEFAULT 1,
  window_start timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  UNIQUE(identifier, endpoint)
);

-- Índice para buscas rápidas
CREATE INDEX idx_rate_limits_lookup ON public.rate_limits(identifier, endpoint, window_start);

-- RLS - apenas edge functions com service role podem acessar
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- Tabela de logs de auditoria para candidaturas
CREATE TABLE public.career_submissions_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_name text NOT NULL,
  candidate_email text NOT NULL,
  candidate_phone text NOT NULL,
  area_of_interest text NOT NULL,
  message text,
  resume_path text NOT NULL,
  resume_filename text NOT NULL,
  ip_address text,
  user_agent text,
  status text DEFAULT 'sent',
  error_message text,
  created_at timestamp with time zone DEFAULT now()
);

-- Índices para consultas
CREATE INDEX idx_career_log_created ON public.career_submissions_log(created_at DESC);
CREATE INDEX idx_career_log_email ON public.career_submissions_log(candidate_email);
CREATE INDEX idx_career_log_status ON public.career_submissions_log(status);

-- RLS - admins podem ler logs, ninguém mais
ALTER TABLE public.career_submissions_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read career logs"
ON public.career_submissions_log
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete career logs"
ON public.career_submissions_log
FOR DELETE
USING (public.has_role(auth.uid(), 'admin'::app_role));