import { Card } from "@/components/ui/Card"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { processSteps, whatWeNeedChecklist } from "@/content/siteContent"

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24">
      <Container className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Process"
          title="A clear 3-step process that reduces buyer friction"
          subtitle="We keep it simple: confirm requirements, fabricate cleanly, then deliver/install with minimal disruption."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {processSteps.map((s, idx) => (
            <Card key={s.title} className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="text-lg font-extrabold tracking-tight">{s.title}</div>
                <div className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                  Step {idx + 1}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <div>
              <div className="text-lg font-extrabold tracking-tight">
                What we need from you
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Share these upfront to speed up the quote and avoid rework.
              </p>
            </div>
            <ul className="grid gap-2 text-sm">
              {whatWeNeedChecklist.map((item) => (
                <li key={item} className="flex gap-2 text-foreground/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}


