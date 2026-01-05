import React, { useMemo, useState } from "react"
import { Phone, Mail, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/Card"
import { Container } from "@/components/ui/Container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Toast } from "@/components/ui/Toast"
import { contactInfo } from "@/content/siteContent"

type ProjectType = "Collapsible / Folding Cart" | "Mall Kiosk" | "Custom Fabrication" | "Not sure"

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function ContactSection() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [projectType, setProjectType] = useState<ProjectType>("Not sure")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)

  const [toast, setToast] = useState<null | { title: string; description?: string; variant?: "success" | "error" }>(
    null
  )

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (name.trim().length < 2) e.name = "Please enter your name."
    if (!isEmail(email)) e.email = "Please enter a valid email."
    if (phone.trim().length < 7) e.phone = "Please enter a valid phone number."
    if (message.trim().length < 10) e.message = "Please describe your project (at least 10 characters)."
    return e
  }, [name, email, phone, message])

  const canSubmit = Object.keys(errors).length === 0 && !sending

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) {
      setToast({ title: "Check the form", description: "Please fix the highlighted fields.", variant: "error" })
      return
    }

    setSending(true)
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        projectType,
        message: message.trim(),
      }

      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001"
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to send message")
      }

      setToast({
        title: "Sent!",
        description: "We'll get back to you as soon as possible.",
        variant: "success",
      })

      setName("")
      setEmail("")
      setPhone("")
      setProjectType("Not sure")
      setMessage("")
    } catch (error) {
      console.error("Error submitting form:", error)
      setToast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "error",
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <Container className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Request a quote"
          title="Tell us what you need - we'll confirm feasibility and price"
          subtitle="Share dimensions, location (mall/site), timeline, and branding needs. Faster inputs = faster quote."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
          <Card className="p-6 sm:p-8">
            <form onSubmit={onSubmit} className="space-y-4" aria-label="Quote request form">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                  {errors.name ? <p className="mt-1 text-xs text-destructive">{errors.name}</p> : null}
                </div>
                <div>
                  <label className="text-sm font-semibold" htmlFor="phone">
                    Phone
                  </label>
                  <input
                    id="phone"
                    className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                  />
                  {errors.phone ? <p className="mt-1 text-xs text-destructive">{errors.phone}</p> : null}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                {errors.email ? <p className="mt-1 text-xs text-destructive">{errors.email}</p> : null}
              </div>

              <div>
                <label className="text-sm font-semibold" htmlFor="projectType">
                  Project type
                </label>
                <select
                  id="projectType"
                  className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value as ProjectType)}
                >
                  <option>Collapsible / Folding Cart</option>
                  <option>Mall Kiosk</option>
                  <option>Custom Fabrication</option>
                  <option>Not sure</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold" htmlFor="message">
                  Details
                </label>
                <textarea
                  id="message"
                  className="mt-2 min-h-32 w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Example: 2m x 1m folding cart, mall location, finish/material preference, target delivery date, branding requirements..."
                />
                {errors.message ? <p className="mt-1 text-xs text-destructive">{errors.message}</p> : null}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" size="lg" disabled={!canSubmit}>
                  {sending ? "Sending..." : "Send request"}
                </Button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>
                    Or call{" "}
                    <a className="font-semibold text-foreground hover:underline" href={`tel:${contactInfo.phone}`}>
                      {contactInfo.phone}
                    </a>
                  </span>
                </div>
              </div>
            </form>
          </Card>

          <div className="space-y-6">
            <Card className="p-6 sm:p-8">
              <div className="text-sm font-semibold text-foreground">Contact</div>
              <dl className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div className="flex gap-3">
                  <dt className="flex items-start gap-2 text-foreground/70">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="w-16">Phone</span>
                  </dt>
                  <dd>
                    <a className="hover:underline" href={`tel:${contactInfo.phone}`}>
                      {contactInfo.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex items-start gap-2 text-foreground/70">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="w-16">Email</span>
                  </dt>
                  <dd>
                    <a className="hover:underline" href={`mailto:${contactInfo.email}`}>
                      {contactInfo.email}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex items-start gap-2 text-foreground/70">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="w-16">Hours</span>
                  </dt>
                  <dd>{contactInfo.hours}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex items-start gap-2 text-foreground/70">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="w-16">Address</span>
                  </dt>
                  <dd>{contactInfo.address}</dd>
                </div>
              </dl>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-[4/3] w-full">
                <iframe
                  title="HOP Fabrications Inc. location"
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61944.80555505554!2d120.56690194863279!3d15.475845899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396c70065a11bf5%3A0xdeeb226ebf15aadb!2sHOP%20Fabrications%20Inc.!5e0!3m2!1sen!2sph!4v1767547016763!5m2!1sen!2sph"
                />
              </div>
            </Card>
          </div>
        </div>
      </Container>

      {toast ? (
        <Toast
          title={toast.title}
          description={toast.description}
          variant={toast.variant ?? "success"}
          onClose={() => setToast(null)}
        />
      ) : null}
    </section>
  )
}


