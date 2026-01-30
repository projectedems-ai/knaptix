"use client"

import { Cpu, Brain, Target, Layers, Users, ArrowRight } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { useState } from "react"
import { cn } from "@/lib/utils"

const reasons = [
  {
    icon: Cpu,
    title: "Technology-First Approach",
    description: "We focus on architecture, scalability, and long-term performance.",
  },
  {
    icon: Brain,
    title: "AI-Driven Mindset",
    description: "Every solution is designed with automation and intelligence in mind.",
  },
  {
    icon: Target,
    title: "Business-Focused Development",
    description: "We understand business goals, not just technical requirements.",
  },
  {
    icon: Layers,
    title: "End-to-End Execution",
    description: "From idea validation to deployment and scaling.",
  },
  {
    icon: Users,
    title: "Dedicated Tech Partnership",
    description: "We work as an extension of your internal team.",
  },
]

export function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute right-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left content */}
          <div className="space-y-8">
            <AnimatedSection animation="fade-in-up">
              <span className="text-sm font-medium uppercase tracking-widest text-accent">Why Knaptix</span>
            </AnimatedSection>
            <AnimatedSection animation="fade-in-up" delay={100}>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Why Choose Us<span className="text-accent">.</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection animation="fade-in-up" delay={200}>
              <p className="text-lg text-muted-foreground">
                We combine technical excellence with business acumen to deliver solutions that truly make a difference.
              </p>
            </AnimatedSection>

            {/* Large feature display */}
            <AnimatedSection animation="fade-in-up" delay={300}>
              <div className="relative mt-8 overflow-hidden rounded-3xl border border-border bg-card p-8 lg:p-10">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
                <div className="relative">
                  {activeIndex !== null ? (
                    <>
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                        {(() => {
                          const IconComponent = reasons[activeIndex].icon
                          return <IconComponent className="h-8 w-8 text-accent" />
                        })()}
                      </div>
                      <h3 className="mt-6 text-2xl font-bold">{reasons[activeIndex].title}</h3>
                      <p className="mt-4 text-lg text-muted-foreground">{reasons[activeIndex].description}</p>
                    </>
                  ) : (
                    <>
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                        <Cpu className="h-8 w-8 text-accent" />
                      </div>
                      <h3 className="mt-6 text-2xl font-bold">Technology-First Approach</h3>
                      <p className="mt-4 text-lg text-muted-foreground">
                        We focus on architecture, scalability, and long-term performance.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right content - List */}
          <div className="space-y-4">
            {reasons.map((reason, index) => (
              <AnimatedSection key={reason.title} animation="slide-in-right" delay={100 + index * 100}>
                <div
                  className={cn(
                    "group relative flex cursor-pointer items-center gap-6 rounded-2xl border border-border bg-card p-6 transition-all duration-500",
                    activeIndex === index
                      ? "border-accent/50 bg-accent/5"
                      : "hover:border-accent/30 hover:bg-secondary/50",
                  )}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                      activeIndex === index ? "bg-accent/20" : "bg-secondary group-hover:bg-accent/10",
                    )}
                  >
                    <reason.icon
                      className={cn(
                        "h-6 w-6 transition-colors duration-300",
                        activeIndex === index ? "text-accent" : "text-muted-foreground group-hover:text-accent",
                      )}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{reason.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                  <ArrowRight
                    className={cn(
                      "h-5 w-5 text-accent transition-all duration-300",
                      activeIndex === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2",
                    )}
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
