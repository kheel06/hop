import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "relative inline-flex transform-gpu items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-[transform,box-shadow,background-color,color,border-color,filter] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "overflow-hidden bg-brand-gold text-brand-charcoal shadow-sm hover:-translate-y-0.5 hover:shadow-md hover:shadow-brand-gold/10 active:translate-y-0 active:brightness-95 active:shadow-sm after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent_0%,rgba(255,255,255,0.28)_35%,transparent_70%)] after:opacity-0 after:transition-opacity after:duration-200 hover:after:opacity-100",
        secondary:
          "border border-brand-charcoal/25 bg-transparent text-brand-charcoal hover:-translate-y-0.5 hover:bg-brand-charcoal/5 hover:shadow-sm active:translate-y-0 active:bg-brand-charcoal/10 dark:text-brand-offwhite dark:border-brand-offwhite/20 dark:hover:bg-brand-offwhite/5 dark:active:bg-brand-offwhite/10",
        ghost:
          "bg-transparent text-foreground hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground active:translate-y-0",
        default:
          "bg-primary text-primary-foreground shadow-sm hover:brightness-95 active:brightness-90",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-11 rounded-md px-6 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
