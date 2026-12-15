CREATE TABLE public.admin_pin_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_hash text NOT NULL,
  attempted_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.admin_pin_attempts TO service_role;
ALTER TABLE public.admin_pin_attempts ENABLE ROW LEVEL SECURITY;
CREATE INDEX admin_pin_attempts_ip_time_idx ON public.admin_pin_attempts (ip_hash, attempted_at DESC);