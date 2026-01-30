"use client"

import { Code, Brain, Globe, ShoppingCart, LinkIcon, Blocks, ArrowUpRight } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { useState } from "react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "We design and develop robust, secure, and scalable software tailored to your business needs.",
    features: ["Enterprise Applications", "SaaS Platforms", "CRM & ERP Systems", "Internal Business Tools"],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "We build AI-powered systems that automate processes, analyze data, and make intelligent decisions.",
    features: [
      "AI Interviewers & Automation",
      "Predictive Analytics",
      "Natural Language Processing",
      "Autonomous AI Agents",
    ],
  },
  {
    icon: Globe,
    title: "Web & App Development",
    description: "High-performance applications built for speed, scalability, and user experience.",
    features: ["Web Apps (React, Next.js)", "Mobile Apps (React Native)", "Progressive Web Apps"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce & EdTech",
    description: "End-to-end platforms designed to convert, engage, and scale.",
    features: ["Custom E-commerce", "Learning Management", "Subscription Platforms", "Payment Integration"],
  },
  {
    icon: Blocks,
    title: "Blockchain Solutions",
    description: "We develop secure, compliant, and scalable blockchain solutions.",
    features: ["RWA Tokenization", "Smart Contracts", "Multichain Apps", "Blockchain Marketplaces"],
  },
  {
    icon: LinkIcon,
    title: "API & Integration",
    description: "Seamless connectivity between systems and third-party services.",
    features: ["RESTful & GraphQL", "Third-party Integration", "Microservices", "Data Synchronization"],
  },
]

export function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-accent/3 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <AnimatedSection animation="fade-in-up">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">What We Do</span>
          </AnimatedSection>
          <AnimatedSection animation="fade-in-up" delay={100}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Our Services<span className="text-accent">.</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fade-in-up" delay={200}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Comprehensive technology solutions designed to transform your business
            </p>
          </AnimatedSection>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} animation="fade-in-up" delay={100 + index * 100}>
              <div
                className={cn(
                  "group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500",
                  "hover:border-accent/30 card-hover",
                )}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hover gradient background */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent transition-opacity duration-500",
                    hoveredIndex === index ? "opacity-100" : "opacity-0",
                  )}
                />

                <div className="relative">
                  {/* Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary transition-all duration-300 group-hover:bg-accent/10 group-hover:scale-110">
                    <service.icon className="h-7 w-7 text-muted-foreground transition-colors duration-300 group-hover:text-accent" />
                  </div>

                  {/* Content */}
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 text-muted-foreground">{service.description}</p>

                  {/* Features */}
                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Arrow indicator */}
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
