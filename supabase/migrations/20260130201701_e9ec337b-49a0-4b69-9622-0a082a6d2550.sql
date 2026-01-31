-- Tabela de logs de auditoria para contatos
CREATE TABLE public.contact_submissions_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name text NOT NULL,
  sender_email text NOT NULL,
  sender_phone text,
  sender_company text,
  message text NOT NULL,
  ip_address text,
  user_agent text,
  status text DEFAULT 'sent',
  error_message text,
  created_at timestamp with time zone DEFAULT now()
);

-- Índices para consultas
CREATE INDEX idx_contact_log_created ON public.contact_submissions_log(created_at DESC);
CREATE INDEX idx_contact_log_email ON public.contact_submissions_log(sender_email);
CREATE INDEX idx_contact_log_status ON public.contact_submissions_log(status);

-- RLS - admins podem ler e deletar logs
ALTER TABLE public.contact_submissions_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read contact logs"
ON public.contact_submissions_log
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete contact logs"
ON public.contact_submissions_log
FOR DELETE
USING (public.has_role(auth.uid(), 'admin'::app_role));