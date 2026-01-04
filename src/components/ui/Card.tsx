import type { PropsWithChildren } from "react"
import { cn } from "@/lib/utils"

export function Card({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-brand-gold/30",
        className
      )}
    >
      {children}
    </div>
  )
}


