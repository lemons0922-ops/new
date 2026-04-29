import { supabase } from "@/src/lib/supabase";

export interface ContactInquiryInput {
  name: string;
  email: string;
  message: string;
}

/**
 * 고객 문의 폼 데이터를 Supabase에 저장합니다.
 * @param data 고객이 입력한 이름, 이메일, 문의 내용
 * @returns 성공 여부 및 에러 정보를 포함한 객체
 */
export async function submitContactInquiry(data: ContactInquiryInput) {
  try {
    const { error } = await supabase
      .from("contact_inquiries")
      .insert([
        {
          name: data.name,
          email: data.email,
          message: data.message,
        },
      ]);

    if (error) {
      console.error("Supabase insert error:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error("Unexpected error submitting contact inquiry:", error);
    return { success: false, error: "An unexpected error occurred." };
  }
}
