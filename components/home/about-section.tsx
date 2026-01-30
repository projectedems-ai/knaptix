"use client"

import { Building2, Rocket, Users } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"

const clients = [
  { icon: Rocket, title: "Startups", description: "Building MVPs & SaaS products" },
  { icon: Building2, title: "Enterprises", description: "Digitizing operations" },
  { icon: Users, title: "Founders", description: "Automating growth using AI" },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-accent/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left content */}
          <div className="space-y-8">
            <AnimatedSection animation="fade-in-up">
              <span className="text-sm font-medium uppercase tracking-widest text-accent">Who We Are</span>
            </AnimatedSection>

            <AnimatedSection animation="fade-in-up" delay={100}>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                About Knaptix<span className="text-accent">.</span>
              </h2>
            </AnimatedSection>

            <div className="space-y-6">
              <AnimatedSection animation="fade-in-up" delay={200}>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Knaptix Ventures Private Limited is a next-generation Software & IT Solutions company based in Pune,
                  India.
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fade-in-up" delay={300}>
                <p className="leading-relaxed text-muted-foreground">
                  We specialize in building custom software products, AI-driven platforms, and high-performance digital
                  systems for businesses across industries. Our core strength lies in blending technology, business
                  logic, and automation to create products that scale.
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fade-in-up" delay={400}>
                <p className="text-lg font-medium text-foreground">
                  At Knaptix, we don't just deliver projects — we become long-term technology partners.
                </p>
              </AnimatedSection>
            </div>
          </div>

          {/* Right content - Client types */}
          <div className="space-y-6">
            <AnimatedSection animation="fade-in-up" delay={200}>
              <h3 className="text-xl font-semibold text-foreground">We work with:</h3>
            </AnimatedSection>

            <div className="space-y-4">
              {clients.map((client, index) => (
                <AnimatedSection key={client.title} animation="slide-in-right" delay={300 + index * 100}>
                  <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-accent/50 card-hover">
                    {/* Hover gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative flex items-start gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-colors duration-300 group-hover:bg-accent/20">
                        <client.icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-foreground">{client.title}</h4>
                        <p className="mt-1 text-muted-foreground">{client.description}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
