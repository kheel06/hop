import { Facebook, Phone, Mail, Clock, MapPin } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { TikTokIcon } from "@/components/icons/TikTokIcon"
import { contactInfo, site } from "@/content/siteContent"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-lg font-extrabold tracking-tight">
              <span className="text-brand-gold">HOP</span>{" "}
              <span className="text-foreground">Fabrications Inc.</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {site.tagline}
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=100076836283363"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition hover:border-brand-gold/40 hover:bg-brand-gold/10 hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.tiktok.com/@hop_fabrications.inc?_r=1&_t=ZS-92nT0WQ2iLw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition hover:border-brand-gold/40 hover:bg-brand-gold/10 hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="TikTok"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground">Contact</div>
            <dl className="mt-3 space-y-2 text-sm text-muted-foreground">
              <div className="flex gap-2">
                <dt className="flex items-start gap-2 text-foreground/70">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="w-12">Phone</span>
                </dt>
                <dd>
                  <a className="hover:underline" href={`tel:${contactInfo.phone}`}>
                    {contactInfo.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="flex items-start gap-2 text-foreground/70">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="w-12">Email</span>
                </dt>
                <dd>
                  <a className="hover:underline" href={`mailto:${contactInfo.email}`}>
                    {contactInfo.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="flex items-start gap-2 text-foreground/70">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="w-12">Hours</span>
                </dt>
                <dd>{contactInfo.hours}</dd>
              </div>
            </dl>
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <MapPin className="h-4 w-4" />
              <span>Address</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{contactInfo.address}</p>
            <p className="mt-4 text-xs text-muted-foreground">
              © {new Date().getFullYear()} {site.companyName}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}


