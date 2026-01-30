"use client"

import { Target, Eye } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"

export function MissionVisionSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-secondary/30" />
      <div className="absolute left-1/2 top-0 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-accent/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <AnimatedSection animation="slide-in-left">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:border-accent/30 lg:p-10">
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 transition-transform duration-300 group-hover:scale-110">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h2 className="mt-8 text-2xl font-bold text-foreground lg:text-3xl">Our Mission</h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  To empower businesses with intelligent, scalable, and automation-driven technology that accelerates
                  growth, efficiency, and innovation.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="slide-in-right" delay={200}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:border-accent/30 lg:p-10">
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 transition-transform duration-300 group-hover:scale-110">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h2 className="mt-8 text-2xl font-bold text-foreground lg:text-3xl">Our Vision</h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  To become a global technology partner for AI-first software solutions, enabling businesses to operate
                  smarter, faster, and more autonomously.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
