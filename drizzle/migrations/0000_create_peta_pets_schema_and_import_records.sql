CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  service_id TEXT NOT NULL,
  service_name JSONB NOT NULL,
  category TEXT NOT NULL,
  category_label JSONB NOT NULL,
  doctor_id TEXT NOT NULL,
  doctor_name JSONB NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'clinic',
  address TEXT,
  price NUMERIC,
  price_type TEXT,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  pet_name TEXT NOT NULL,
  pet_type TEXT NOT NULL DEFAULT 'cat',
  pet_age TEXT,
  pet_gender TEXT,
  notes TEXT,
  source TEXT,
  legacy_creator_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.bookings TO anon, authenticated;
GRANT ALL ON public.bookings TO service_role;

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read bookings" ON public.bookings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can create bookings" ON public.bookings FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can update bookings" ON public.bookings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE public.med_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  medicine_id TEXT NOT NULL,
  medicine_name JSONB NOT NULL,
  price NUMERIC,
  price_label TEXT,
  qty INTEGER NOT NULL DEFAULT 1,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'ar',
  legacy_creator_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.med_orders TO anon, authenticated;
GRANT ALL ON public.med_orders TO service_role;

ALTER TABLE public.med_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read med_orders" ON public.med_orders FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can create med_orders" ON public.med_orders FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'cat',
  age TEXT,
  gender TEXT,
  breed TEXT,
  weight TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.pets TO anon, authenticated;
GRANT ALL ON public.pets TO service_role;

ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read pets" ON public.pets FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can create pets" ON public.pets FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can update pets" ON public.pets FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can delete pets" ON public.pets FOR DELETE TO anon, authenticated USING (true);

CREATE TABLE public.vaccinations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID REFERENCES public.pets(id) ON DELETE CASCADE,
  pet_name TEXT,
  vaccine_id TEXT,
  vaccine_name JSONB,
  date TEXT NOT NULL,
  next_date TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.vaccinations TO anon, authenticated;
GRANT ALL ON public.vaccinations TO service_role;

ALTER TABLE public.vaccinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read vaccinations" ON public.vaccinations FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can create vaccinations" ON public.vaccinations FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can delete vaccinations" ON public.vaccinations FOR DELETE TO anon, authenticated USING (true);

CREATE INDEX bookings_created_at_idx ON public.bookings (created_at DESC);
CREATE INDEX med_orders_created_at_idx ON public.med_orders (created_at DESC);
CREATE INDEX pets_created_at_idx ON public.pets (created_at DESC);
CREATE INDEX vaccinations_pet_id_idx ON public.vaccinations (pet_id);
CREATE INDEX vaccinations_next_date_idx ON public.vaccinations (next_date);

INSERT INTO public.bookings (
  id, ref, status, service_id, service_name, category, category_label,
  doctor_id, doctor_name, date, time, location, address, price, price_type,
  customer_name, phone, pet_name, pet_type, pet_age, pet_gender, notes, source,
  legacy_creator_id, created_at, updated_at
) VALUES
(
  '95b208c8-54c7-431d-ab73-9f684be26619', 'PP-ILJUR', 'pending', 'emg-home',
  '{"ar": "طوارئ منزلية", "en": "Home emergency visit"}'::jsonb,
  'emergency', '{"ar": "الطوارئ", "en": "Emergency"}'::jsonb,
  'muawiya', '{"ar": "د. معاوية محمد علي الفاضل", "en": "Dr. Muawiya Mohamed Ali Al-Fadil"}'::jsonb,
  '2026-11-28', '20:00', 'home', 'شمبات الاراضي رقم التلفون 0116720522', NULL, 'request',
  'معاوية محمد خالد', '0907349793', 'دال لي', 'cat', '9 شهور', 'male',
  'اثريهيزثتيخيرينيريهيريخطرينيتت', NULL, '786c1047-dbd9-4a6a-a952-ae2d77a6f562',
  '2026-11-28T14:37:47.163396+00:00', '2026-11-28T14:37:47.163396+00:00'
),
(
  '4a189aaa-56e3-4dcd-b6f0-f1fd7cd2e04d', 'PP-JV0MV', 'pending', 'cons-normal',
  '{"ar": "استشارة عادية", "en": "Normal consultation"}'::jsonb,
  'consultation', '{"ar": "الاستشارات", "en": "Consultations"}'::jsonb,
  'any', '{"ar": "أي طبيب متاح", "en": "Any available doctor"}'::jsonb,
  '2026-11-28', '20:00', 'home', 'امدرمان الثورة', 30000, 'fixed',
  'معاوية محمد علي', '0995522895', 'سيمبا', 'cat', 'شهرين', 'male',
  'اسهال مع استفراغ', NULL, '786c1047-dbd9-4a6a-a952-ae2d77a6f562',
  '2026-11-28T15:13:08.419862+00:00', '2026-11-28T15:13:08.419862+00:00'
),
(
  '9cc8fc6f-14d4-433c-b650-1e4c02d4012c', 'PP-KEGV1', 'pending', 'cons-periodic',
  '{"ar": "استشارة دورية", "en": "Periodic consultation"}'::jsonb,
  'consultation', '{"ar": "الاستشارات", "en": "Consultations"}'::jsonb,
  'any', '{"ar": "أي طبيب متاح", "en": "Any available doctor"}'::jsonb,
  '2026-11-28', '20:00', 'home', 'امدرمان الثور الحارة 19', 80000, 'fixed',
  'مناسك علي معاذ', '090909099', 'دال لي', 'cat', '9 شهور', 'male',
  'نزلة برد', 'whatsapp', '786c1047-dbd9-4a6a-a952-ae2d77a6f562',
  '2026-11-28T15:28:15.613926+00:00', '2026-11-28T15:28:15.613926+00:00'
),
(
  '100ff63c-5f6b-4115-86c8-dd771b2187d4', 'PP-KVGSV', 'pending', 'exam-pregnancy',
  '{"ar": "سونار الحمل", "en": "Pregnancy ultrasound"}'::jsonb,
  'examination', '{"ar": "الفحوصات", "en": "Examinations"}'::jsonb,
  'any', '{"ar": "أي طبيب متاح", "en": "Any available doctor"}'::jsonb,
  '2026-11-30', '16:00', 'home', 'شمبات الحلة', NULL, 'request',
  'ابوعبيدة محمد عثمان عبيد', '0129967471', 'لولي', 'cat', '9شهر', 'male',
  'لايوجد', 'whatsapp', '34eb0bf3-e3a5-4459-8467-a48dd56c9bf6',
  '2026-11-28T15:41:43.891004+00:00', '2026-11-28T15:41:43.891004+00:00'
),
(
  '2bb5e1a4-2276-4823-a985-9f973193b342', 'PP-L1I9X', 'pending', 'surg-minor-home',
  '{"ar": "عمليات صغيرة في المنزل", "en": "Small surgeries at home"}'::jsonb,
  'surgery', '{"ar": "العمليات", "en": "Surgeries"}'::jsonb,
  'any', '{"ar": "أي طبيب متاح", "en": "Any available doctor"}'::jsonb,
  '2026-12-03', '16:30', 'home', 'شمبات الحلة', 400000, 'fixed',
  'معاوية محمد علي', '0907349793', 'علي', 'cat', 'سنتين', 'male',
  'حسب الطبيب', 'whatsapp', '786c1047-dbd9-4a6a-a952-ae2d77a6f562',
  '2026-11-28T15:46:10.597497+00:00', '2026-11-28T15:46:10.597497+00:00'
),
(
  '16ffd984-3eb1-48e7-a843-24011264851b', 'PP-NSWYS', 'pending', 'vax-triple',
  '{"ar": "التطعيم الثلاثي", "en": "Triple vaccine"}'::jsonb,
  'vaccination', '{"ar": "التطعيمات والجرعات", "en": "Vaccinations & doses"}'::jsonb,
  'any', '{"ar": "أي طبيب متاح", "en": "Any available doctor"}'::jsonb,
  '2026-11-29', '13:30', 'home', 'امدرمان الثورة الحارة 21', NULL, 'request',
  'الاء عبد الرحمن فيصل', '0999116779', 'ريمبو', 'cat', 'شهرين ونص', 'male',
  'تطعيم ثلاثي', 'whatsapp', 'c95317c1-4ef7-47fb-bace-8ddf7dfdd348',
  '2026-11-28T17:03:29.392276+00:00', '2026-11-28T17:03:29.392276+00:00'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.med_orders (
  id, medicine_id, medicine_name, price, price_label, qty,
  customer_name, phone, lang, legacy_creator_id, created_at, updated_at
) VALUES
(
  '4402a251-5cb9-4ff5-8dc4-b2541cd9b97c', 'med-antibiotic',
  '{"ar": "مضادات حيوية", "en": "Antibiotic medicines"}'::jsonb,
  95000, '95,000 ج.س', 1, 'ابوعبيدة محمد عثمان عبيد', '0129967471', 'ar',
  '34eb0bf3-e3a5-4459-8467-a48dd56c9bf6',
  '2026-11-28T15:15:24.207531+00:00', '2026-11-28T15:15:24.207531+00:00'
),
(
  'cd5a3680-34f2-4973-84c8-07d58689a3ad', 'med-antibiotic',
  '{"ar": "مضادات حيوية", "en": "Antibiotic medicines"}'::jsonb,
  95000, '95,000 ج.س', 1, 'الهام علي عبد الله', '09090922552', 'ar',
  '786c1047-dbd9-4a6a-a952-ae2d77a6f562',
  '2026-11-28T15:30:16.942662+00:00', '2026-11-28T15:30:16.942662+00:00'
)
ON CONFLICT (id) DO NOTHING;