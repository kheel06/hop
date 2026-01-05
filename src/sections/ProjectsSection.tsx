import { useMemo, useState } from "react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { Container } from "@/components/ui/Container"
import { ImageLightbox } from "@/components/ui/ImageLightbox"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { projects, type ProjectCategory } from "@/content/siteContent"
import { cn } from "@/lib/utils"

const tabs: Array<"All" | ProjectCategory> = [
  "All",
  "Carts",
  "Kiosks",
  "Mall Kiosks",
  "Custom",
  "Food Trailer",
  "Outdoor Kiosk",
  "Collapsible Grazing Table",
  "Collapsible/Folding Event Carts",
  "Custom Built Tables",
  "Specialized Custom Built Push Cart",
]

export function ProjectsSection() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All")
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null)

  const filtered = useMemo(() => {
    if (tab === "All") return projects
    return projects.filter((p) => p.category === tab)
  }, [tab])

  return (
    <section id="projects" className="scroll-mt-24 bg-card/30">
      <Container className="py-12 sm:py-16">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Featured projects"
              title="Examples of carts, kiosks, and custom builds"
              subtitle="Replace placeholders with real project photos/captions from Facebook for maximum credibility."
            />
            <div className="flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={cn(
                    "rounded-md border px-3 py-2 text-sm font-semibold transition",
                    t === tab
                      ? "border-brand-gold/40 bg-brand-gold/15 text-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                  aria-pressed={t === tab}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => (
            <Reveal key={p.title} delayMs={idx * 70}>
              <Card className="flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLightboxImage({ src: p.image.src, alt: p.image.alt })}
                  className="group relative h-48 w-full overflow-hidden"
                  aria-label={`View ${p.title} in full size`}
                >
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {p.category}
                  </span>
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="rounded-full bg-black/50 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                      Click to zoom
                    </div>
                  </div>
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-base font-extrabold tracking-tight">
                    {p.title}
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.outcome}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={80}>
          <div className="mt-10 rounded-2xl border border-border bg-background p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div>
                <div className="text-xl font-extrabold tracking-tight">
                  Want a build that matches your brand and mall requirements?
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Send us your dimensions and branding. We’ll confirm feasibility and
                  provide a clear quote.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Button size="lg" onClick={() => (window.location.hash = "#contact")}>
                  Request a Quote
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => window.open("mailto:hopfabricationsinc24@gmail.com")}
                >
                  Email Us
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {lightboxImage && (
        <ImageLightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          isOpen={!!lightboxImage}
          onClose={() => setLightboxImage(null)}
        />
      )}
    </section>
  )
}


