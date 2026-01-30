"use client"

import type React from "react"

import { motion } from "framer-motion"
import { FileText, ArrowUpRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState } from "react"

const services = [
  "Software Development",
  "AI & Machine Learning",
  "Web & Mobile Apps",
  "Blockchain Solutions",
  "IoT & Robotics",
  "Cloud & DevOps",
  "UI/UX Design",
  "Enterprise Automation",
]

const budgetRanges = ["Under $10K", "$10K - $25K", "$25K - $50K", "$50K - $100K", "$100K+"]

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    services: [] as string[],
    budget: "",
    timeline: "",
    description: "",
  })

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Quote request submitted:", formData)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-3xl opacity-30" />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <FileText className="h-10 w-10" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Get a Quote</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              Tell us about your project and we will provide a detailed estimate. No commitment required.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-10"
          >
            {/* Contact Information */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Contact Information</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12 rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-12 rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Services Selection */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Services Required</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((service) => (
                  <button
                    key={service}
                    type="button"
                    onClick={() => toggleService(service)}
                    className={`flex items-center gap-2 rounded-xl border p-4 text-left text-sm transition-all duration-300 ${
                      formData.services.includes(service)
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border bg-background text-muted-foreground hover:border-accent/50"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                        formData.services.includes(service)
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border"
                      }`}
                    >
                      {formData.services.includes(service) && <Check className="h-3 w-3" />}
                    </div>
                    {service}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget & Timeline */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Budget & Timeline</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Estimated Budget</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {budgetRanges.map((budget) => (
                      <button
                        key={budget}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget })}
                        className={`rounded-xl border p-3 text-sm transition-all duration-300 ${
                          formData.budget === budget
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border bg-background text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timeline">Expected Timeline</Label>
                  <Input
                    id="timeline"
                    placeholder="e.g., 3 months, ASAP"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="h-12 rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Project Description */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Project Description</h2>
              <div className="space-y-2">
                <Label htmlFor="description">Tell us about your project *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project requirements, goals, and any specific features you need..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-[200px] rounded-xl resize-none"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <Button type="submit" size="lg" className="group gap-2 rounded-full px-12 text-lg">
                Request Quote
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <p className="mt-4 text-sm text-muted-foreground">
                We typically respond within 24-48 hours with a detailed proposal.
              </p>
            </div>
          </motion.form>
        </div>
      </section>
    </div>
  )
}
