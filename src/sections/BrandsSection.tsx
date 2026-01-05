import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"

const brands = [
  { id: 1, src: "/images/brand1.jpg", alt: "Brand partner 1" },
  { id: 2, src: "/images/brand2.jpg", alt: "Brand partner 2" },
  { id: 3, src: "/images/brand3.jpg", alt: "Brand partner 3" },
  { id: 4, src: "/images/brand4.jpg", alt: "Brand partner 4" },
  { id: 5, src: "/images/brand5.jpg", alt: "Brand partner 5" },
  { id: 6, src: "/images/brand6.jpg", alt: "Brand partner 6" },
  { id: 7, src: "/images/brand7.jpg", alt: "Brand partner 7" },
  { id: 8, src: "/images/brand8.jpg", alt: "Brand partner 8" },
  { id: 9, src: "/images/brand9.jpg", alt: "Brand partner 9" },
  { id: 10, src: "/images/brand10.jpg", alt: "Brand partner 10" },
  { id: 11, src: "/images/brand11.jpg", alt: "Brand partner 11" },
]

export function BrandsSection() {
  return (
    <section id="brands" className="scroll-mt-24 overflow-hidden py-12 sm:py-16">
      <Container>
        <SectionHeader
          eyebrow="Our Partners"
          title="Brands We Work With"
          subtitle="Trusted by leading companies across various industries"
        />
      </Container>

      <div className="relative mt-10 overflow-hidden">
        {/* Gradient overlays for smooth edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />

        {/* Scrolling container */}
        <div className="flex">
          <div className="flex animate-scroll-right">
            {/* Triple the brands for seamless infinite scroll */}
            {[...Array(3)].map((_, setIndex) => (
              <div key={setIndex} className="flex">
                {brands.map((brand) => (
                  <div
                    key={`set-${setIndex}-${brand.id}`}
                    className="mx-4 flex h-32 w-48 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:scale-105 hover:border-brand-gold/30 hover:shadow-md"
                    aria-hidden={setIndex > 0}
                  >
                    <img
                      src={brand.src}
                      alt={brand.alt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

