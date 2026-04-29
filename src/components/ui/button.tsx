import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/src/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-200 font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-default disabled:pointer-events-none disabled:bg-disabled-default disabled:text-disabled-on-disabled disabled:border-disabled-default disabled:border",
  {
    variants: {
      variant: {
        primary: "bg-brand-default text-brand-on-brand hover:bg-brand-hover border border-transparent",
        neutral: "bg-neutral-tertiary text-neutral-default border border-neutral-secondary hover:bg-neutral-tertiary-hover",
        subtle: "bg-transparent text-neutral-default hover:bg-neutral-tertiary-hover border border-transparent hover:border-neutral-secondary",
        danger: "bg-danger-default text-danger-on-danger hover:bg-danger-hover border border-transparent",
      },
      size: {
        medium: "h-[40px] px-300 py-200 text-[16px] gap-200",
        small: "h-[32px] px-200 py-[6px] text-[14px] gap-100",
        icon: "h-[40px] w-[40px]",
        iconSmall: "h-[32px] w-[32px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "medium",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  iconStart?: React.ReactNode
  iconEnd?: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, iconStart, iconEnd, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {iconStart && <span className="shrink-0">{iconStart}</span>}
        {children}
        {iconEnd && <span className="shrink-0">{iconEnd}</span>}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
