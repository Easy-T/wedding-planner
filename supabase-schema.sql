-- 1. 커플의 공유 공간 (Wedding Project)
CREATE TABLE public.wedding_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner1_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  partner2_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  invite_code TEXT UNIQUE NOT NULL, -- 파트너 초대용 6자리 난수
  wedding_date DATE,
  total_budget BIGINT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. 견적 비교 리스트 (Quotes)
CREATE TABLE public.quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.wedding_projects(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('venue', 'dress', 'studio', 'makeup', 'misc')),
  vendor_name TEXT NOT NULL,
  price BIGINT DEFAULT 0,
  memo TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. 통합 일정 (Schedules)
CREATE TABLE public.schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.wedding_projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date_time TIMESTAMP WITH TIME ZONE NOT NULL,
  location TEXT,
  is_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ========================================================
-- 보안: Row Level Security (RLS) 정책 설정 (자신의 프로젝트만 접근 가능)
-- ========================================================
ALTER TABLE public.wedding_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedules ENABLE ROW LEVEL SECURITY;

-- Project: 파트너 1이거나 파트너 2인 경우 열람 가능
CREATE POLICY "View projects they belong to" ON public.wedding_projects 
  FOR SELECT USING (auth.uid() = partner1_id OR auth.uid() = partner2_id);

-- Quotes: 자기가 속한 프로젝트의 견적만 열람 가능
CREATE POLICY "View quotes of their projects" ON public.quotes 
  FOR SELECT USING (
    project_id IN (
      SELECT id FROM public.wedding_projects 
      WHERE partner1_id = auth.uid() OR partner2_id = auth.uid()
    )
  );

-- Schedules: 자기가 속한 프로젝트의 일정만 열람 가능
CREATE POLICY "View schedules of their projects" ON public.schedules 
  FOR SELECT USING (
    project_id IN (
      SELECT id FROM public.wedding_projects 
      WHERE partner1_id = auth.uid() OR partner2_id = auth.uid()
    )
  );
