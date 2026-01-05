import { AppLayout } from "@/components/layout/AppLayout"
import { Navbar, type NavItem } from "@/components/layout/Navbar"
import { useActiveSection } from "@/hooks/useActiveSection"
import { AboutSection } from "@/sections/AboutSection"
import { BrandsSection } from "@/sections/BrandsSection"
import { ContactSection } from "@/sections/ContactSection"
import { HeroSection } from "@/sections/HeroSection"
import { ProcessSection } from "@/sections/ProcessSection"
import { ProjectsSection } from "@/sections/ProjectsSection"
import { ServicesSection } from "@/sections/ServicesSection"
import { site } from "@/content/siteContent"

const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "brands", label: "Brands" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
]

export default function App() {
  const activeId = useActiveSection(navItems.map((n) => n.id))

  return (
    <AppLayout>
      <Navbar
        companyName={site.companyName}
        items={navItems}
        activeId={activeId}
        onRequestQuote={() => (window.location.hash = "#contact")}
      />
      <main id="main">
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <BrandsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </AppLayout>
  )
}
