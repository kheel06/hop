import { Container } from "@/components/ui/Container"
import { Reveal } from "@/components/Reveal"
import { trustItems } from "@/content/siteContent"

export function TrustBar() {
  return (
    <section aria-label="Trust indicators" className="border-b border-border bg-background">
      <Container className="py-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {trustItems.slice(0, 6).map((item, idx) => (
            <Reveal key={`${item.label}-${item.value}`} delayMs={idx * 60}>
              <div className="rounded-xl border border-border bg-card px-4 py-4">
                <div className="text-lg font-extrabold tracking-tight text-foreground">
                  {item.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-muted-foreground">
                  {item.label}
                  {item.note ? (
                    <span className="ml-1 text-[10px] font-medium opacity-75">
                      • {item.note}
                    </span>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}


