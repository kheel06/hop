export type ProjectCategory = "Carts" | "Kiosks" | "Custom"

export interface TrustItem {
  label: string
  value: string
  note?: string
}

export interface ServiceItem {
  title: string
  description: string
  bullets: [string, string, string]
  icon: "cart" | "kiosk" | "fabrication" | "branding" | "delivery" | "electrical"
}

export interface ProjectItem {
  title: string
  category: ProjectCategory
  outcome: string
  image: {
    src: string
    alt: string
  }
}

export interface ProcessStep {
  title: string
  description: string
}

export interface ContactInfo {
  phone: string
  email: string
  address: string
  hours: string
}

export const site = {
  companyName: "HOP Fabrications Inc.",
  tagline:
    "Professional fabrication solutions for collapsible carts, mall kiosks, and custom builds.",
  ctaPrimary: "Request a Quote",
  ctaSecondary: "View Projects",
  heroHeadline: "Collapsible Carts & Mall Kiosks Built for Retail and Food Brands",
  heroSubhead:
    "Fast turnaround, consistent fit & finish, and professional support across the Philippines.",
  heroBullets: [
    "Mall-ready builds",
    "Durable finishes",
    "Custom branding",
    "Nationwide delivery (confirm)",
  ],
} as const

export const trustItems: TrustItem[] = [
  { value: "10+ Years", label: "Experience" },
  { value: "500+ Projects", label: "Completed" },
  { value: "100%", label: "Quality Guarantee" },
  { value: "24/7", label: "Customer Support" },
]

export const services: ServiceItem[] = [
  {
    title: "Collapsible / Folding Carts & Counters",
    description: "Designed for fast setup, compact storage, and daily durability.",
    bullets: ["Heavy-duty frames", "Smooth folding mechanisms", "Brand-ready panels"],
    icon: "cart",
  },
  {
    title: "Mall Kiosks / Mall Carts",
    description: "Professional kiosks built to meet mall requirements and look premium.",
    bullets: ["Mall-compliant dimensions", "Clean electrical routing (if needed)", "Secure storage"],
    icon: "kiosk",
  },
  {
    title: "Custom Metal / Wood + Metal Fabrication",
    description: "Custom builds for retail, food, and commercial fit-outs.",
    bullets: ["Steel & stainless options", "Powder coat / paint finish", "Precise fabrication"],
    icon: "fabrication",
  },
  {
    title: "Branding / Graphics Integration",
    description: "We can coordinate branding and finishing details for a cohesive install.",
    bullets: ["Signage mounts", "Lightbox/trim (confirm)", "Clean cable management"],
    icon: "branding",
  },
  {
    title: "Delivery / Installation",
    description: "We can deliver and install depending on project scope and location.",
    bullets: ["Protective packaging", "Site coordination", "Install support (confirm)"],
    icon: "delivery",
  },
  {
    title: "Electrical / POS + Lighting Integration",
    description: "Clean, retail-ready power and device integration so your setup looks premium and works on day one.",
    bullets: ["Concealed cable management", "Outlet / USB placement (as needed)", "POS / iPad mounts + device shelving"],
    icon: "electrical",
  },
]

export const projects: ProjectItem[] = [
  {
    title: "Folding Cart with Storage & Signage",
    category: "Carts",
    outcome: "Reduced setup time by ~50% with efficient folding mechanism.",
    image: { src: "/images/project1.jpg", alt: "HOP Fabrication folding cart project" },
  },
  {
    title: "Mall Kiosk Build — Premium Finish",
    category: "Kiosks",
    outcome: "Improved presentation and durability for high-traffic retail environment.",
    image: { src: "/images/project2.jpg", alt: "HOP Fabrication mall kiosk project" },
  },
  {
    title: "Custom Fabrication — Mixed Materials",
    category: "Custom",
    outcome: "Built to spec and installed on schedule with professional finish.",
    image: { src: "/images/project3.jpg", alt: "HOP Fabrication custom fabrication project" },
  },
  {
    title: "Collapsible Food Cart — Branded Design",
    category: "Carts",
    outcome: "Portable solution with custom branding for food service operations.",
    image: { src: "/images/project4.jpg", alt: "HOP Fabrication food cart project" },
  },
  {
    title: "Retail Kiosk — Modern Aesthetic",
    category: "Kiosks",
    outcome: "Sleek design meets mall requirements with enhanced functionality.",
    image: { src: "/images/project5.jpg", alt: "HOP Fabrication retail kiosk project" },
  },
  {
    title: "Custom Counter Build — Professional Grade",
    category: "Custom",
    outcome: "Tailored fabrication solution meeting specific client requirements.",
    image: { src: "/images/project6.jpg", alt: "HOP Fabrication custom counter project" },
  },
  {
    title: "Mobile Cart System — Versatile Design",
    category: "Carts",
    outcome: "Multi-purpose cart solution adaptable for various retail applications.",
    image: { src: "/images/project7.jpg", alt: "HOP Fabrication mobile cart project" },
  },
  {
    title: "Premium Mall Kiosk — Enhanced Features",
    category: "Kiosks",
    outcome: "Feature-rich kiosk design with integrated storage and display capabilities.",
    image: { src: "/images/project8.jpg", alt: "HOP Fabrication premium kiosk project" },
  },
  {
    title: "Specialized Custom Build — Unique Requirements",
    category: "Custom",
    outcome: "Custom fabrication project designed to meet unique operational needs.",
    image: { src: "/images/project9.jpg", alt: "HOP Fabrication specialized custom project" },
  },
  {
    title: "Compact Folding Cart — Space Efficient",
    category: "Carts",
    outcome: "Maximized storage capacity with minimal footprint for tight retail spaces.",
    image: { src: "/images/project10.jpg", alt: "HOP Fabrication compact cart project" },
  },
  {
    title: "Premium Display Kiosk — Brand Showcase",
    category: "Kiosks",
    outcome: "Elevated brand presence with professional display and lighting integration.",
    image: { src: "/images/project11.jpg", alt: "HOP Fabrication display kiosk project" },
  },
  {
    title: "Custom Workstation Build — Tailored Solution",
    category: "Custom",
    outcome: "Specialized workstation designed for specific operational workflow requirements.",
    image: { src: "/images/project12.jpg", alt: "HOP Fabrication custom workstation project" },
  },
]

export const processSteps: ProcessStep[] = [
  {
    title: "Consult",
    description: "Share your dimensions, branding, and timeline—we’ll confirm feasibility and quote.",
  },
  {
    title: "Fabricate",
    description: "We build with consistent fit & finish, with progress updates as needed.",
  },
  {
    title: "Deliver / Install",
    description: "We coordinate delivery (and install if needed) so you’re ready to operate fast.",
  },
]

export const whatWeNeedChecklist: string[] = [
  "Target dimensions / footprint",
  "Branding files (logo, colors, layout)",
  "Location (mall/site) and restrictions",
  "Timeline / desired delivery date",
]

export const contactInfo: ContactInfo = {
  phone: "+63 912 416 2229",
  email: "hopfabricationsinc24@gmail.com",
  address: "Sitio Centro Brgy Balanti, Tarlac, Philippines",
  hours: "Mon–Fri 8:00 AM–6:00 PM, Sat 9:00 AM–4:00 PM",
}


