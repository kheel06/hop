export type ProjectCategory =
  | "Carts"
  | "Kiosks"
  | "Mall Kiosks"
  | "Custom"
  | "Food Trailer"
  | "Outdoor Kiosk"
  | "Collapsible Grazing Table"
  | "Collapsible/Folding Event Carts"
  | "Custom Built Tables"
  | "Specialized Custom Built Push Cart"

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
]

export const projects: ProjectItem[] = [
  {
    title: "Grazing Table",
    category: "Collapsible Grazing Table",
    outcome: "Reduced setup time by ~50% with efficient folding mechanism.",
    image: { src: "/images/project1.jpg", alt: "HOP Fabrication collapsible grazing table project" },
  },
  {
    title: "Premium Finish",
    category: "Food Trailer",
    outcome: "Mobile food service solution with professional lighting and branding for high-visibility operations.",
    image: { src: "/images/project2.jpg", alt: "HOP Fabrication food trailer project" },
  },
  {
    title: "Premium Build",
    category: "Mall Kiosks",
    outcome: "Professional mall kiosk with custom branding and LED lighting for high-traffic retail locations.",
    image: { src: "/images/project3.jpg", alt: "HOP Fabrication mall kiosk project" },
  },
  {
    title: "Branded Design",
    category: "Outdoor Kiosk",
    outcome: "Weather-resistant outdoor kiosk with custom branding perfect for exterior retail locations.",
    image: { src: "/images/project4.jpg", alt: "HOP Fabrication outdoor kiosk project" },
  },
  {
    title: "Modern Aesthetic",
    category: "Kiosks",
    outcome: "Sleek design meets mall requirements with enhanced functionality.",
    image: { src: "/images/project5.jpg", alt: "HOP Fabrication retail kiosk project" },
  },
  {
    title: "Professional Grade",
    category: "Custom",
    outcome: "Tailored fabrication solution meeting specific client requirements.",
    image: { src: "/images/project6.jpg", alt: "HOP Fabrication custom counter project" },
  },
  {
    title: "Event Setup",
    category: "Collapsible Grazing Table",
    outcome: "Elegant collapsible grazing table with tiered display for catering and event services.",
    image: { src: "/images/project7.jpg", alt: "HOP Fabrication collapsible grazing table project" },
  },
  {
    title: "Premium Design",
    category: "Collapsible/Folding Event Carts",
    outcome: "Space-efficient folding event cart with premium finish and integrated LED lighting.",
    image: { src: "/images/project8.jpg", alt: "HOP Fabrication collapsible folding event cart project" },
  },
  {
    title: "Push Cart Design",
    category: "Specialized Custom Built Push Cart",
    outcome: "Custom fabrication project designed to meet unique operational needs.",
    image: { src: "/images/project9.jpg", alt: "HOP Fabrication specialized custom built push cart project" },
  },
  {
    title: "Compact Design",
    category: "Mall Kiosks",
    outcome: "Compact mall kiosk with optimized footprint and modern aesthetic for tight retail spaces.",
    image: { src: "/images/project10.jpg", alt: "HOP Fabrication mall kiosk project" },
  },
  {
    title: "Outdoor Display",
    category: "Collapsible Grazing Table",
    outcome: "Professional outdoor grazing table with lighting and floral accents for upscale events.",
    image: { src: "/images/project11.jpg", alt: "HOP Fabrication collapsible grazing table project" },
  },
  {
    title: "Tailored Solution",
    category: "Custom Built Tables",
    outcome: "Specialized workstation designed for specific operational workflow requirements.",
    image: { src: "/images/project12.jpg", alt: "HOP Fabrication custom built tables project" },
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


