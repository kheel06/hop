import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/Container"
import { Reveal } from "@/components/Reveal"
import { site } from "@/content/siteContent"

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-24">
      <div className="relative overflow-hidden border-b border-border">
        {/* Industrial background (SVG placeholders live in /public/images) */}
        <div
          className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_20%_20%,rgba(193,146,32,0.18),transparent_55%),radial-gradient(800px_circle_at_80%_0%,rgba(230,227,218,0.14),transparent_45%),linear-gradient(to_bottom,rgba(47,46,55,0.04),transparent)] dark:bg-[radial-gradient(1000px_circle_at_20%_20%,rgba(193,146,32,0.18),transparent_55%),radial-gradient(800px_circle_at_80%_0%,rgba(230,227,218,0.08),transparent_45%),linear-gradient(to_bottom,rgba(0,0,0,0.25),transparent)]"
          aria-hidden="true"
        />
        <Container className="relative py-12 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
                  <p className="text-base font-extrabold tracking-[0.18em] text-brand-gold sm:text-lg">
                    {site.companyName.toUpperCase()}
                  </p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                {site.heroHeadline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {site.heroSubhead}
              </p>

              <ul className="mt-6 grid gap-2 text-sm text-foreground/80 sm:grid-cols-2">
                {site.heroBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" onClick={() => (window.location.hash = "#contact")}>
                  {site.ctaPrimary}
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => (window.location.hash = "#projects")}
                >
                  {site.ctaSecondary}
                </Button>
              </div>

              <p className="mt-6 text-xs text-muted-foreground">
                Serving the Philippines • Quotes based on size, materials, and branding needs
              </p>
            </Reveal>

            <Reveal delayMs={120} className="relative">
              <div className="rounded-2xl border border-border bg-card p-3 shadow-sm overflow-hidden">
                <img
                  src="/images/hero-sec.png"
                  alt="HOP Fabrication professional fabrication solutions"
                  loading="eager"
                  className="h-auto w-full rounded-xl object-cover"
                />
              </div>
              <div className="pointer-events-none absolute -bottom-5 -left-5 hidden rounded-xl border border-border bg-background/80 px-4 py-3 text-sm shadow-sm backdrop-blur lg:block">
                <div className="font-semibold text-foreground">Built for daily retail use</div>
                <div className="text-muted-foreground">Durable frames • clean finish • serviceable parts</div>
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  )
}


