import { ServiceIcon } from "@/components/icons/ServiceIcons"
import { Reveal } from "@/components/Reveal"
import { Card } from "@/components/ui/Card"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { services } from "@/content/siteContent"

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24">
      <Container className="py-12 sm:py-16">
        <Reveal>
          <SectionHeader
            eyebrow="Capabilities"
            title="Built for retail realities: durability, compliance, fast setup"
            subtitle="We fabricate carts, kiosks, and custom builds with professional fit & finish—so your team can focus on selling, not repairs."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, idx) => (
            <Reveal key={svc.title} delayMs={idx * 70}>
              <Card className="flex h-full flex-col p-6">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gold/15 text-brand-gold">
                    <ServiceIcon name={svc.icon} className="h-5 w-5" />
                  </div>
                  <div className="text-base font-extrabold tracking-tight">
                    {svc.title}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {svc.description}
                </p>
                <ul className="mt-4 flex-1 space-y-2 text-sm">
                  {svc.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-foreground/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}


