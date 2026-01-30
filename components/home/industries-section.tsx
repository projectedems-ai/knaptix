"use client"

import { GraduationCap, ShoppingBag, Landmark, Building, HeartPulse, Plane, Factory, Rocket } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { useState } from "react"
import { cn } from "@/lib/utils"

const industries = [
  { name: "EdTech", icon: GraduationCap, description: "Learning platforms & educational tools" },
  { name: "E-commerce", icon: ShoppingBag, description: "Online stores & marketplaces" },
  { name: "FinTech", icon: Landmark, description: "Financial services & payments" },
  { name: "Real Estate", icon: Building, description: "Property management solutions" },
  { name: "Healthcare", icon: HeartPulse, description: "Medical & health applications" },
  { name: "Travel", icon: Plane, description: "Booking & travel solutions" },
  { name: "Manufacturing", icon: Factory, description: "Industrial automation systems" },
  { name: "Startups", icon: Rocket, description: "MVP & SaaS development" },
]

export function IndustriesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-secondary/30" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <AnimatedSection animation="fade-in-up">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Industries</span>
          </AnimatedSection>
          <AnimatedSection animation="fade-in-up" delay={100}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Industries We Serve<span className="text-accent">.</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fade-in-up" delay={200}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Delivering tailored solutions across diverse sectors
            </p>
          </AnimatedSection>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
          {industries.map((industry, index) => (
            <AnimatedSection key={industry.name} animation="scale-in" delay={100 + index * 50}>
              <div
                className={cn(
                  "group relative flex flex-col items-center overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-all duration-500",
                  "hover:border-accent/30 card-hover",
                )}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hover gradient */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-b from-accent/10 to-transparent transition-opacity duration-500",
                    hoveredIndex === index ? "opacity-100" : "opacity-0",
                  )}
                />

                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary transition-all duration-300 group-hover:bg-accent/10 group-hover:scale-110">
                    <industry.icon className="h-8 w-8 text-muted-foreground transition-colors duration-300 group-hover:text-accent" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{industry.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {industry.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
