import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// 프론트엔드 전용 클라이언트 (SSR 미적용 - MVP 클라이언트 전용)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
