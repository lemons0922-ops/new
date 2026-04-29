import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  description?: string
  errorMessage?: string
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, description, errorMessage, ...props }, ref) => {
    const isError = !!errorMessage

    return (
      <div className="flex flex-col gap-200 w-full relative">
        {label && (
          <label className={cn(
            "text-body-medium font-medium",
            props.disabled ? "text-disabled-default" : "text-neutral-default"
          )}>
            {label}
          </label>
        )}

        {description && (
          <p className={cn(
            "text-body-small",
            props.disabled ? "text-disabled-default" : "text-neutral-default opacity-70"
          )}>
            {description}
          </p>
        )}

        <textarea
          ref={ref}
          className={cn(
            "flex min-h-[120px] w-full rounded-200 border px-400 py-300 text-body-medium ring-offset-white placeholder:text-neutral-default placeholder:opacity-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-default disabled:cursor-not-allowed disabled:bg-disabled-default disabled:border-disabled-default disabled:text-disabled-on-disabled transition-colors resize-none",
            isError
              ? "border-danger-default text-danger-default"
              : "border-neutral-secondary text-neutral-default bg-white",
            className
          )}
          {...props}
        />

        {isError && errorMessage && (
          <p className="text-body-small text-danger-default mt-1">
            {errorMessage}
          </p>
        )}
      </div>
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
