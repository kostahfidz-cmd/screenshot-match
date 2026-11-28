CREATE TABLE public.profiles (id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, display_name text NOT NULL DEFAULT '', daily_target integer NOT NULL DEFAULT 15 CHECK (daily_target BETWEEN 5 AND 60), created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profiles_read_own ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY profiles_update_own ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE FUNCTION public.create_tahsin_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$ BEGIN INSERT INTO public.profiles (id, display_name) VALUES (new.id, coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'full_name', '')); RETURN new; END; $$;
CREATE TRIGGER tahsin_profile_after_signup AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_tahsin_profile();
CREATE TABLE public.letters (id text PRIMARY KEY, arabic text NOT NULL, name text NOT NULL, makhraj text NOT NULL, location text NOT NULL, breath text NOT NULL, voice text NOT NULL, tongue text NOT NULL, mouth text NOT NULL, special text NOT NULL DEFAULT '');
GRANT SELECT ON public.letters TO anon, authenticated;
GRANT ALL ON public.letters TO service_role;
ALTER TABLE public.letters ENABLE ROW LEVEL SECURITY;
CREATE POLICY letters_public_read ON public.letters FOR SELECT TO anon, authenticated USING (true);
INSERT INTO public.letters (id,arabic,name,makhraj,location,breath,voice,tongue,mouth,special) VALUES
('hamzah','ء','Hamzah','al-halq','Tenggorokan bawah','Jahr','Syiddah','Istifal','Inftah',''),
('ha','ه','Ha Besar','al-halq','Tenggorokan bawah','Hams','Rakhawah','Istifal','Inftah',''),
('ain','ع','Ain','al-halq','Tenggorokan tengah','Jahr','Tawassuth','Istifal','Inftah',''),
('ha-kecil','ح','Ha Kecil','al-halq','Tenggorokan tengah','Hams','Rakhawah','Istifal','Inftah',''),
('ghain','غ','Ghain','al-halq','Tenggorokan atas','Jahr','Rakhawah','Isti’la','Inftah',''),
('kha','خ','Kha','al-halq','Tenggorokan atas','Hams','Rakhawah','Isti’la','Inftah',''),
('qaf','ق','Qaf','al-lisan','Pangkal lidah','Jahr','Syiddah','Isti’la','Inftah','Qolqolah'),
('kaf','ك','Kaf','al-lisan','Pangkal lidah','Hams','Syiddah','Istifal','Inftah',''),
('jim','ج','Jim','al-lisan','Tengah lidah','Jahr','Syiddah','Istifal','Inftah','Qolqolah'),
('syin','ش','Syin','al-lisan','Tengah lidah','Hams','Rakhawah','Istifal','Inftah','Tafasysyi'),
('ya','ي','Ya','al-lisan','Tengah lidah','Jahr','Rakhawah','Istifal','Inftah','Lin'),
('dhad','ض','Dhad','al-lisan','Tepi lidah','Jahr','Rakhawah','Isti’la','Ithbaq','Istithalah'),
('lam','ل','Lam','al-lisan','Tepi lidah','Jahr','Tawassuth','Istifal','Inftah','Inhiraf'),
('nun','ن','Nun','al-lisan','Ujung lidah','Jahr','Tawassuth','Istifal','Inftah','Ghunnah'),
('ra','ر','Ra','al-lisan','Ujung lidah','Jahr','Tawassuth','Istifal','Inftah','Inhiraf, Takrir'),
('ta','ت','Ta','al-lisan','Ujung lidah','Hams','Syiddah','Istifal','Inftah',''),
('dal','د','Dal','al-lisan','Ujung lidah','Jahr','Syiddah','Istifal','Inftah','Qolqolah'),
('tha','ط','Tha','al-lisan','Ujung lidah','Jahr','Syiddah','Isti’la','Ithbaq','Qolqolah'),
('zay','ز','Zay','al-lisan','Ujung lidah','Jahr','Rakhawah','Istifal','Inftah','Shofr'),
('sin','س','Sin','al-lisan','Ujung lidah','Hams','Rakhawah','Istifal','Inftah','Shofr'),
('shad','ص','Shad','al-lisan','Ujung lidah','Hams','Rakhawah','Isti’la','Inftah','Shofr'),
('tsa','ث','Tsa','al-lisan','Ujung lidah','Hams','Rakhawah','Istifal','Inftah',''),
('dzal','ذ','Dzal','al-lisan','Ujung lidah','Jahr','Rakhawah','Istifal','Inftah',''),
('dzha','ظ','Dzha','al-lisan','Ujung lidah','Jahr','Rakhawah','Isti’la','Ithbaq',''),
('fa','ف','Fa','asy-syafatan','Bibir bawah','Hams','Rakhawah','Istifal','Inftah',''),
('wau','و','Wau','asy-syafatan','Bibir atas dan bawah','Jahr','Rakhawah','Istifal','Inftah','Lin'),
('ba','ب','Ba','asy-syafatan','Bibir atas dan bawah','Jahr','Syiddah','Istifal','Inftah','Qolqolah'),
('mim','م','Mim','asy-syafatan','Bibir atas dan bawah','Jahr','Tawassuth','Istifal','Inftah','Ghunnah'),
('alif-mad','ا','Alif Mad','al-jauf','Rongga mulut dan tenggorokan','—','—','—','—','Mad 2 harakat'),
('ya-mad','ي','Ya Mad','al-jauf','Rongga mulut dan tenggorokan','—','—','—','—','Mad 2 harakat'),
('wau-mad','و','Wau Mad','al-jauf','Rongga mulut dan tenggorokan','—','—','—','—','Mad 2 harakat'),
('ghunnah','نّ مّ','Ghunnah','al-khaisyum','Rongga hidung','—','—','—','—','Dengung');
CREATE TABLE public.lesson_progress (user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE, letter_id text NOT NULL REFERENCES public.letters(id), practice_id text NOT NULL CHECK (practice_id IN ('harakat','sukun','tanwin','review')), completed_at timestamptz NOT NULL DEFAULT now(), duration_seconds integer NOT NULL DEFAULT 0 CHECK (duration_seconds BETWEEN 0 AND 3600), PRIMARY KEY(user_id,letter_id,practice_id));
GRANT SELECT, INSERT, DELETE ON public.lesson_progress TO authenticated;
GRANT ALL ON public.lesson_progress TO service_role;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY progress_read_own ON public.lesson_progress FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY progress_insert_own ON public.lesson_progress FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY progress_delete_own ON public.lesson_progress FOR DELETE TO authenticated USING (auth.uid() = user_id);