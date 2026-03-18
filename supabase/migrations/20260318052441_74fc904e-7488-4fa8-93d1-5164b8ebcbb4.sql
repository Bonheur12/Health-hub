
-- Allow all authenticated users to read user_roles (needed to find doctors)
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
CREATE POLICY "Authenticated users can view roles" ON public.user_roles
  FOR SELECT TO authenticated
  USING (true);

-- Allow conversations to be updated (for timestamp updates)
CREATE POLICY "Users can update own conversations" ON public.conversations
  FOR UPDATE TO authenticated
  USING (auth.uid() = patient_id OR auth.uid() = doctor_id);
