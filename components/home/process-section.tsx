"use client"

import { AnimatedSection } from "@/components/ui/animated-section"
import { cn } from "@/lib/utils"
import { useState } from "react"

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "Understanding your business, users, and objectives.",
  },
  {
    number: "02",
    title: "Architecture & Design",
    description: "Technical planning, UI/UX, and system architecture.",
  },
  {
    number: "03",
    title: "Development & Testing",
    description: "Agile development with continuous testing.",
  },
  {
    number: "04",
    title: "Launch & Optimization",
    description: "Deployment, monitoring, and performance optimization.",
  },
  {
    number: "05",
    title: "Support & Scaling",
    description: "Continuous improvements and feature expansions.",
  },
]

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-secondary/30" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <AnimatedSection animation="fade-in-up">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Our Process</span>
          </AnimatedSection>
          <AnimatedSection animation="fade-in-up" delay={100}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              How We Work<span className="text-accent">.</span>
            </h2>
          </AnimatedSection>
        </div>

        {/* Timeline */}
        <div className="mt-16 lg:mt-20">
          {/* Progress bar */}
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="relative mb-12 hidden lg:block">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-border" />
              <div
                className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-accent transition-all duration-500"
                style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              />
              <div className="relative flex justify-between">
                {steps.map((step, index) => (
                  <button
                    key={step.number}
                    onClick={() => setActiveStep(index)}
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300",
                      index <= activeStep
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-card text-muted-foreground hover:border-accent/50",
                    )}
                  >
                    <span className="text-sm font-bold">{step.number}</span>
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Steps grid */}
          <div className="grid gap-4 md:grid-cols-5">
            {steps.map((step, index) => (
              <AnimatedSection key={step.number} animation="fade-in-up" delay={200 + index * 100}>
                <div
                  className={cn(
                    "group relative cursor-pointer overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-500",
                    activeStep === index
                      ? "border-accent bg-accent/5 scale-105"
                      : "border-border hover:border-accent/30",
                  )}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  {/* Step indicator for mobile */}
                  <div className="mb-4 flex items-center justify-between lg:hidden">
                    <span
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors duration-300",
                        activeStep === index
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary text-muted-foreground",
                      )}
                    >
                      {step.number}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "hidden lg:block text-4xl font-bold transition-colors duration-300",
                      activeStep === index ? "text-accent" : "text-muted/30",
                    )}
                  >
                    {step.number}
                  </span>
                  <h3
                    className={cn(
                      "mt-4 font-semibold transition-colors duration-300",
                      activeStep === index ? "text-foreground" : "text-foreground",
                    )}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>

                  {/* Active indicator */}
                  <div
                    className={cn(
                      "absolute bottom-0 left-0 h-1 bg-accent transition-all duration-500",
                      activeStep === index ? "w-full" : "w-0",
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
