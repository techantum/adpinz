-- Adpinz reads and writes through the server-side service role only.
DO $$
DECLARE
  t record;
BEGIN
  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.tablename);
    EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon, authenticated', t.tablename);
    EXECUTE format('GRANT ALL ON TABLE public.%I TO service_role', t.tablename);
  END LOOP;
END $$;
