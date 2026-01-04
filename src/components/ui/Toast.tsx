import { cn } from "@/lib/utils"

export function Toast({
  title,
  description,
  variant = "success",
  onClose,
}: {
  title: string
  description?: string
  variant?: "success" | "error"
  onClose: () => void
}) {
  return (
    <div className="fixed inset-x-0 bottom-4 z-[60] px-4">
      <div
        role="status"
        className={cn(
          "mx-auto max-w-md rounded-xl border bg-background p-4 shadow-lg",
          variant === "success"
            ? "border-brand-gold/35"
            : "border-destructive/40"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-extrabold tracking-tight">{title}</div>
            {description ? (
              <div className="mt-1 text-sm text-muted-foreground">{description}</div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Close notification"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}


