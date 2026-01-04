import { cn } from "@/lib/utils"

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "left" | "center"
  className?: string
}) {
  return (
    <header
      className={cn(
        align === "center" ? "text-center" : "text-left",
        "max-w-3xl",
        align === "center" ? "mx-auto" : "",
        className
      )}
    >
      {eyebrow ? (
        <div className="text-xs font-semibold tracking-[0.18em] text-brand-gold">
          {eyebrow.toUpperCase()}
        </div>
      ) : null}
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}


