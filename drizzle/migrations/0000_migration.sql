CREATE TABLE public.counselling_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL CHECK (char_length(student_name) BETWEEN 1 AND 100),
  mobile text NOT NULL CHECK (mobile ~ '^[6-9][0-9]{9}$'),
  neet_score integer CHECK (neet_score BETWEEN 0 AND 720),
  applicant_type text NOT NULL CHECK (applicant_type IN ('Parent','Student')),
  education text NOT NULL CHECK (education IN ('Intermediate','Graduate','10th Class or below')),
  stream text CHECK (stream IN ('BiPC','MPC','MBiPC','Others')),
  neet_qualified text NOT NULL CHECK (neet_qualified IN ('Yes','No')),
  preferred_countries text[] NOT NULL DEFAULT '{}' CHECK (array_length(preferred_countries,1) IS NULL OR array_length(preferred_countries,1) <= 30),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.counselling_leads TO anon, authenticated;
GRANT ALL ON public.counselling_leads TO service_role;
ALTER TABLE public.counselling_leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a lead" ON public.counselling_leads FOR INSERT TO anon, authenticated WITH CHECK (true);