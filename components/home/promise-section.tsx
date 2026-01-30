"use client"

import { MessageSquare, Clock, Shield, HeartHandshake, DollarSign } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"

const promises = [
  { icon: MessageSquare, text: "Clear communication" },
  { icon: Clock, text: "Timely delivery" },
  { icon: Shield, text: "Secure & scalable code" },
  { icon: HeartHandshake, text: "Long-term support" },
  { icon: DollarSign, text: "Transparent pricing" },
]

export function PromiseSection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24">
      {/* Background with gradient */}
      <div className="absolute inset-0 -z-10 bg-foreground" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-accent/20 via-transparent to-accent/20" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <AnimatedSection animation="fade-in-up">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-background sm:text-3xl lg:text-4xl">What You Can Expect</h2>
          </div>
        </AnimatedSection>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 lg:gap-12">
          {promises.map((promise, index) => (
            <AnimatedSection key={promise.text} animation="fade-in-up" delay={100 + index * 100}>
              <div className="group flex items-center gap-3 rounded-full border border-background/20 bg-background/5 px-6 py-3 backdrop-blur-sm transition-all duration-300 hover:bg-background/10 hover:border-background/30">
                <promise.icon className="h-5 w-5 text-accent" />
                <span className="font-medium text-background">{promise.text}</span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
