import { Menu, X } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/Container"
import { cn } from "@/lib/utils"

const NAV_HEIGHT_PX = 72

export type NavItem = { id: string; label: string }

export function Navbar({
  companyName,
  items,
  activeId,
  onRequestQuote,
}: {
  companyName: string
  items: NavItem[]
  activeId: string
  onRequestQuote: () => void
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const activeIndex = useMemo(
    () => Math.max(0, items.findIndex((i) => i.id === activeId)),
    [items, activeId]
  )

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur">
      <Container className="h-[72px]">
        <div className="flex h-full items-center justify-between gap-4">
          <a
            href="#home"
            className="min-w-0 font-extrabold tracking-tight text-foreground"
            aria-label={`${companyName} - Home`}
            onClick={(e) => {
              e.preventDefault()
              setOpen(false)
              const element = document.getElementById("home")
              if (element) {
                const top = element.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT_PX
                window.scrollTo({ top, behavior: "smooth" })
              }
            }}
          >
            <span className="text-brand-gold">HOP</span>{" "}
            <span className="hidden sm:inline">Fabrications Inc.</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={item.id === activeId ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-semibold transition-all duration-200",
                  item.id === activeId
                    ? "bg-brand-gold/20 text-foreground"
                    : "text-muted-foreground hover:bg-brand-gold/10 hover:text-foreground"
                )}
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById(item.id)
                  if (element) {
                    const top = element.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT_PX
                    window.scrollTo({ top, behavior: "smooth" })
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              className="hidden md:inline-flex"
              size="lg"
              onClick={onRequestQuote}
            >
              Request a Quote
            </Button>

            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      {open ? (
        <div className="border-t border-border md:hidden">
          <Container className="py-3">
            <div className="flex flex-col gap-1">
              {items.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "rounded-md px-3 py-3 text-sm font-semibold transition-colors",
                    item.id === activeId
                      ? "bg-brand-gold/20 text-foreground"
                      : "text-muted-foreground hover:bg-brand-gold/10 hover:text-foreground"
                  )}
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    const element = document.getElementById(item.id)
                    if (element) {
                      const top = element.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT_PX
                      window.scrollTo({ top, behavior: "smooth" })
                    }
                  }}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setOpen(false)
                    onRequestQuote()
                    // If browser doesn't scroll due to hash timing, ensure focus-ish behavior.
                    window.setTimeout(() => window.scrollBy(0, -NAV_HEIGHT_PX), 0)
                  }}
                >
                  Request a Quote
                </Button>
              </div>
            </div>
          </Container>
        </div>
      ) : null}
      {/* Screen-reader hint for the scroll offset */}
      <div className="sr-only" aria-hidden="true">
        Sticky nav height: {NAV_HEIGHT_PX}px. Active section index: {activeIndex + 1}.
      </div>
    </header>
  )
}


