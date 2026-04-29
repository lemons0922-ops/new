import { createClient } from "@supabase/supabase-js";

// 환경변수가 없으면 에러가 발생하도록 처리 (개발 환경에서의 실수 방지)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Please check your .env.local file."
  );
}

// 애플리케이션 전체에서 재사용할 단일 클라이언트 인스턴스
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
