import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/src/lib/utils"

const cardVariants = cva(
  "flex flex-col items-center justify-center gap-200 rounded-400 border border-neutral-secondary bg-white text-center relative overflow-hidden transition-all",
  {
    variants: {
      size: {
        large: "w-full max-w-[326px] min-h-[105px] p-400",
        small: "w-full max-w-[157px] min-h-[82px] p-400",
      },
    },
    defaultVariants: {
      size: "large",
    },
  }
)

const cardTitleVariants = cva(
  "leading-tight font-bold text-neutral-default",
  {
    variants: {
      size: {
        large: "text-[24px] tracking-[-0.48px]",
        small: "text-[20px]",
      },
    },
    defaultVariants: {
      size: "large",
    },
  }
)

const cardDescriptionVariants = cva(
  "text-neutral-default opacity-70 leading-[1.4]",
  {
    variants: {
      size: {
        large: "text-body-medium",
        small: "text-body-small",
      },
    },
    defaultVariants: {
      size: "large",
    },
  }
)

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof cardVariants> {
  title: React.ReactNode
  description: React.ReactNode
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, size, title, description, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ size, className }))}
        {...props}
      >
        <h3 className={cn(cardTitleVariants({ size }))}>{title}</h3>
        <p className={cn(cardDescriptionVariants({ size }))}>{description}</p>
      </div>
    )
  }
)
Card.displayName = "Card"

export { Card, cardVariants }
