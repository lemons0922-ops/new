import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

// ─── Variants ────────────────────────────────────────────────────────────────
//
// Figma node: 44:5167 "Input Field"
// States:  Default | Error | Disabled
// Size:    medium (py-300 = 12px) | small (py-200 = 8px)
//
const inputVariants = cva(
  // Base — always applied
  [
    "flex w-full rounded-200 border bg-white px-400",
    "text-body-medium leading-none",
    "ring-offset-white",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "placeholder:text-neutral-tertiary",          // #b3b3b3 — matches Figma "Placeholder" valueType
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-default",
    "transition-colors",
  ].join(" "),
  {
    variants: {
      // Figma: Default / Error / Disabled
      variant: {
        default:  "border-neutral-secondary text-neutral-default",
        error:    "border-danger-default text-neutral-default",
        disabled: "border-disabled-default bg-disabled-default text-disabled-on-disabled cursor-not-allowed",
      },
      // Figma: two row heights visible in screenshot
      size: {
        medium: "py-300",   // 12px  — default
        small:  "py-200",   // 8px
      },
    },
    defaultVariants: {
      variant: "default",
      size: "medium",
    },
  }
);

// ─── Props ───────────────────────────────────────────────────────────────────
export interface InputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size"           // avoid collision with native HTML size
  >,
    VariantProps<typeof inputVariants> {
  /** 입력 필드 라벨 */
  label?: string;
  /** 라벨 아래 보조 설명 텍스트 */
  description?: string;
  /** 에러 메시지 — 값이 있으면 variant="error" 자동 적용 */
  errorMessage?: string;
}

// ─── Component ───────────────────────────────────────────────────────────────
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      size,
      label,
      description,
      errorMessage,
      disabled,
      ...props
    },
    ref
  ) => {
    // Disabled prop overrides variant
    const resolvedVariant =
      disabled ? "disabled"
      : errorMessage ? "error"
      : variant ?? "default";

    const id = props.id ?? React.useId();

    return (
      <div className="flex flex-col gap-200 w-full">
        {/* Label */}
        {label && (
          <label
            htmlFor={id}
            className={cn(
              "text-body-medium font-medium leading-snug",
              resolvedVariant === "disabled"
                ? "text-disabled-default"
                : "text-neutral-default"
            )}
          >
            {label}
          </label>
        )}

        {/* Description */}
        {description && (
          <p
            className={cn(
              "text-body-small leading-snug -mt-100",
              resolvedVariant === "disabled"
                ? "text-disabled-default"
                : "text-neutral-default opacity-70"
            )}
          >
            {description}
          </p>
        )}

        {/* Input element */}
        <input
          id={id}
          ref={ref}
          disabled={disabled}
          aria-invalid={resolvedVariant === "error"}
          aria-describedby={errorMessage ? `${id}-error` : undefined}
          className={cn(
            inputVariants({ variant: resolvedVariant, size }),
            className
          )}
          {...props}
        />

        {/* Error message */}
        {errorMessage && (
          <p
            id={`${id}-error`}
            role="alert"
            className="text-body-small text-danger-default"
          >
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input, inputVariants };
