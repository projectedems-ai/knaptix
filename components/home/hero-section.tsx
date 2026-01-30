"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { Counter } from "@/components/ui/counter"

const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 15, suffix: "+", label: "Tech Experts" },
  { value: 24, suffix: "/7", label: "Support" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background pt-24">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/3 h-[400px] w-[400px] rounded-full bg-accent/3 blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <AnimatedSection animation="fade-in-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm font-medium text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Now building the future
              </span>
            </AnimatedSection>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                <AnimatedSection animation="fade-in-up" delay={100}>
                  <span className="block">Where deep tech</span>
                </AnimatedSection>
                <AnimatedSection animation="fade-in-up" delay={200}>
                  <span className="block">meets a</span>
                </AnimatedSection>
                <AnimatedSection animation="fade-in-up" delay={300}>
                  <span className="block text-accent">human mindset.</span>
                </AnimatedSection>
              </h1>
            </div>

            <AnimatedSection animation="fade-in-up" delay={400}>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                We are a collective of curious and passionate techies building intelligent, scalable, and future-ready
                digital products that drive business transformation.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-in-up" delay={500}>
              <div className="flex flex-col gap-4 sm:flex-row">
                <MagneticButton>
                  <Button size="lg" asChild className="group gap-2 rounded-full px-8 text-base">
                    <Link href="#contact">
                      Start Your Project
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="group gap-2 rounded-full px-8 text-base bg-transparent"
                  >
                    <Link href="#services">
                      Explore Services
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Button>
                </MagneticButton>
              </div>
            </AnimatedSection>
          </div>

          {/* Right visual */}
          <AnimatedSection animation="scale-in" delay={300} className="relative hidden lg:block">
            <div className="relative aspect-square">
              {/* Animated rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute h-full w-full animate-[spin_20s_linear_infinite] rounded-full border border-border/30" />
                <div className="absolute h-[85%] w-[85%] animate-[spin_15s_linear_infinite_reverse] rounded-full border border-border/20" />
                <div className="absolute h-[70%] w-[70%] animate-[spin_25s_linear_infinite] rounded-full border border-accent/20" />
              </div>

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative z-10 flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-secondary/50 shadow-2xl">
                  <div className="text-center">
                    <span className="text-5xl font-bold text-foreground">K</span>
                    <div className="mt-2 text-sm font-medium text-muted-foreground">Ventures</div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute left-0 top-1/4 animate-float rounded-xl bg-card border border-border p-4 shadow-xl">
                <div className="text-sm font-medium text-foreground">AI-Powered</div>
                <div className="text-xs text-muted-foreground">Solutions</div>
              </div>
              <div className="absolute right-0 bottom-1/4 animate-float animation-delay-300 rounded-xl bg-card border border-border p-4 shadow-xl">
                <div className="text-sm font-medium text-foreground">Blockchain</div>
                <div className="text-xs text-muted-foreground">Technology</div>
              </div>
              <div className="absolute left-1/4 bottom-0 animate-float animation-delay-600 rounded-xl bg-card border border-border p-4 shadow-xl">
                <div className="text-sm font-medium text-foreground">IoT & Robotics</div>
                <div className="text-xs text-muted-foreground">Integration</div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Stats */}
        <AnimatedSection animation="fade-in-up" delay={600} className="mt-20 lg:mt-32">
          <div className="grid grid-cols-2 gap-8 rounded-2xl border border-border bg-card/50 p-8 backdrop-blur-sm lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-foreground lg:text-4xl">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
