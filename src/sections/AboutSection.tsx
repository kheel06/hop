import { Card } from "@/components/ui/Card"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { site } from "@/content/siteContent"

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-card/30">
      <Container className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="About"
          title="Built by a fabrication team that cares about fit, finish, and reliability"
          subtitle="Credibility-first: clear communication, professional workmanship, and builds made for daily use in malls and retail environments."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {site.companyName}
            </h3>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-muted-foreground">
              We are registered Philippine based company,dedicated to delivering
              comprehensive business solutions tailored to the needs of food cart
              industry.
            </p>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-muted-foreground">
              We provide innovative fabrication services that align seamlessly with
              the unique requirements of our clients
            </p>
          </Card>

          <div className="grid gap-6">
            <Card className="overflow-hidden">
              <img
                src="/images/hop-logo.jpg"
                alt="HOP Fabrications Inc. logo"
                loading="lazy"
                className="h-56 w-full bg-white object-contain p-6"
              />
            </Card>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { value: "500+", label: "Projects Completed" },
                { value: "10+ years", label: "Experience" },
                { value: "100%", label: "Quality Guarantee" },
                { value: "24/7", label: "Customer Support" },
              ].map((s) => (
                <Card key={s.label} className="p-6">
                  <div className="text-2xl font-extrabold tracking-tight">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-muted-foreground">
                    {s.label}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}


