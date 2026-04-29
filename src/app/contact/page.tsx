"use client";

import React, { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Header } from "@/src/components/ui/header";
import { cn } from "@/src/lib/utils";
import { submitContactInquiry } from "@/src/lib/api/contact";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const KOREAN_REGEX = /^[가-힣\s]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isFormFilled =
    form.name.trim().length > 0 &&
    form.email.trim().length > 0 &&
    form.message.trim().length > 0;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "이름을 입력해 주세요.";
    } else if (!KOREAN_REGEX.test(form.name.trim())) {
      newErrors.name = "이름은 한글로만 입력해 주세요.";
    }

    if (!form.email.trim()) {
      newErrors.email = "이메일을 입력해 주세요.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      newErrors.email = "올바른 이메일 형식이 아닙니다.";
    }

    if (!form.message.trim()) {
      newErrors.message = "문의 내용을 입력해 주세요.";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "문의 내용은 10자 이상 입력해 주세요.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    // Clear error on change
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const response = await submitContactInquiry(form);

    setIsSubmitting(false);

    if (response.success) {
      setSubmitted(true);
    } else {
      setSubmitError(response.error || "서버 전송 중 오류가 발생했습니다.");
    }
  };

  return (
    <main className="min-h-screen bg-neutral-tertiary">
      {/* Global Header */}
      <Header
        navItems={[
          { label: "Products" },
          { label: "Solutions" },
          { label: "Community" },
          { label: "Pricing" },
          { label: "Contact", active: true },
        ]}
      />
      <section className="flex flex-col items-center justify-center py-24 px-4 gap-400 text-center">
        <div className="flex flex-col items-center gap-300">
          <p className="text-brand-default text-sm font-bold tracking-[1.4px] uppercase">
            Contact
          </p>
          <h1 className="text-[48px] font-bold leading-tight tracking-[-0.96px] text-neutral-default">
            교육 문의 &amp; 협업
          </h1>
          <p className="text-body-medium text-neutral-default opacity-70 max-w-xl">
            기업 출강, 온라인 강의 협업, 또는 디자인 관련 문의가 있으시면 이메일로 편하게 연락주세요.
          </p>
        </div>

        {/* Form Card */}
        <div className="w-full max-w-[800px] bg-white border border-neutral-secondary rounded-400 shadow-md p-1000 mt-400">
          {submitted ? (
            /* Success state */
            <div className="flex flex-col items-center justify-center gap-400 py-800 text-center">
              <div className="w-16 h-16 rounded-full bg-positive-default flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 text-positive-on-positive"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-neutral-default mb-200">
                  문의가 접수되었습니다!
                </h2>
                <p className="text-body-medium text-neutral-default opacity-70">
                  빠른 시일 내에 답변 드리겠습니다.
                </p>
              </div>
              <Button
                variant="neutral"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", message: "" });
                }}
              >
                다시 문의하기
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-500">
              {/* 이름 */}
              <Input
                label="이름 (한글)"
                description="실명(한글)을 입력해주세요."
                placeholder="이름을 입력하세요"
                value={form.name}
                onChange={handleChange("name")}
                errorMessage={errors.name}
                autoComplete="name"
                size="medium"
              />

              {/* 이메일 */}
              <Input
                label="이메일"
                type="email"
                description="답변을 받을 수 있는 정확한 이메일을 입력해주세요."
                placeholder="이메일 주소를 입력하세요"
                value={form.email}
                onChange={handleChange("email")}
                errorMessage={errors.email}
                autoComplete="email"
                size="medium"
              />

              {/* 문의 내용 */}
              <Textarea
                label="문의 내용"
                placeholder="문의하실 내용을 입력하세요"
                value={form.message}
                onChange={handleChange("message")}
                errorMessage={errors.message}
                rows={5}
              />

              {/* 버튼 상태 안내 */}
              {!isFormFilled && (
                <p className="text-body-small text-neutral-default opacity-60 text-center -mb-200">
                  모든 항목을 입력하면 문의를 보낼 수 있습니다.
                </p>
              )}

              {/* Submit Error */}
              {submitError && (
                <p className="text-body-medium text-danger-default font-medium text-center">
                  {submitError}
                </p>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="medium"
                className="w-full"
                disabled={!isFormFilled || isSubmitting}
              >
                {isSubmitting ? "전송 중..." : "메일 보내기"}
              </Button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
