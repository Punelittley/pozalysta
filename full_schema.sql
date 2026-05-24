-- ==========================================
-- 1. ТАБЛИЦЫ
-- ==========================================

-- Таблица: services
CREATE TABLE IF NOT EXISTS public.services (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT,
    price TEXT,
    duration TEXT,
    description TEXT,
    image TEXT,
    indications JSONB DEFAULT '[]'::jsonb,
    contraindications JSONB DEFAULT '[]'::jsonb,
    allowed_masters UUID[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Таблица: profiles
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    phone TEXT,
    birthdate DATE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Таблица: masters
CREATE TABLE IF NOT EXISTS public.masters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    photo TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Таблица: master_categories
CREATE TABLE IF NOT EXISTS public.master_categories (
    master_id UUID REFERENCES public.masters(id) ON DELETE CASCADE,
    category TEXT NOT NULL,
    PRIMARY KEY (master_id, category)
);


-- ==========================================
-- 2. БЕЗОПАСНОСТЬ (RLS - Row Level Security)
-- ==========================================

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.masters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.master_categories ENABLE ROW LEVEL SECURITY;


-- ==========================================
-- 3. ПОЛИТИКИ ДОСТУПА (POLICIES)
-- ==========================================

-- Политики для services
DROP POLICY IF EXISTS "Allow public read access on services" ON public.services;
CREATE POLICY "Allow public read access on services" ON public.services FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow admin manage services" ON public.services;
CREATE POLICY "Allow admin manage services" ON public.services FOR ALL USING (auth.role() = 'authenticated');


-- Политики для profiles
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);


-- Политики для masters
DROP POLICY IF EXISTS "Allow public read access on masters" ON public.masters;
CREATE POLICY "Allow public read access on masters" ON public.masters FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow admin manage masters" ON public.masters;
CREATE POLICY "Allow admin manage masters" ON public.masters FOR ALL USING (auth.role() = 'authenticated');


-- Политики для master_categories
DROP POLICY IF EXISTS "Allow public read access on master_categories" ON public.master_categories;
CREATE POLICY "Allow public read access on master_categories" ON public.master_categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow admin manage master_categories" ON public.master_categories;
CREATE POLICY "Allow admin manage master_categories" ON public.master_categories FOR ALL USING (auth.role() = 'authenticated');
