-- Criar bucket privado para currículos
INSERT INTO storage.buckets (id, name, public)
VALUES ('curriculos', 'curriculos', false);

-- Política para permitir upload anônimo (qualquer visitante pode enviar currículo)
CREATE POLICY "Allow anonymous upload"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'curriculos');

-- Política para admins poderem baixar currículos
CREATE POLICY "Allow admin download"
ON storage.objects
FOR SELECT
USING (
  bucket_id = 'curriculos' 
  AND public.has_role(auth.uid(), 'admin'::public.app_role)
);

-- Política para admins poderem deletar currículos
CREATE POLICY "Allow admin delete"
ON storage.objects
FOR DELETE
USING (
  bucket_id = 'curriculos' 
  AND public.has_role(auth.uid(), 'admin'::public.app_role)
);