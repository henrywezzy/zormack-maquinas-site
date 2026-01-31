-- Política restritiva para career_submissions_log
CREATE POLICY "No public insert - service role only"
ON public.career_submissions_log
FOR INSERT
WITH CHECK (false);

-- Política restritiva para contact_submissions_log  
CREATE POLICY "No public insert - service role only"
ON public.contact_submissions_log
FOR INSERT
WITH CHECK (false);