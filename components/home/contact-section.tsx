"use client"

import { Mail, Globe, MapPin, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"
import { MagneticButton } from "@/components/ui/magnetic-button"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "official@knaptix.in",
    href: "mailto:official@knaptix.in",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.knaptix.in",
    href: "https://www.knaptix.in",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, Maharashtra, India",
    href: null,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute left-0 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />
      <div className="absolute right-0 top-0 -z-10 h-[300px] w-[300px] rounded-full bg-accent/5 blur-[80px]" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left content */}
          <div className="space-y-8">
            <AnimatedSection animation="fade-in-up">
              <span className="text-sm font-medium uppercase tracking-widest text-accent">Contact Us</span>
            </AnimatedSection>
            <AnimatedSection animation="fade-in-up" delay={100}>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Let's Build Something
                <br />
                <span className="text-accent">Powerful Together.</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection animation="fade-in-up" delay={200}>
              <p className="text-lg text-muted-foreground">
                Have an idea, product, or business challenge? We're ready to help you turn it into a scalable digital
                solution.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-in-up" delay={300}>
              <MagneticButton>
                <Button
                  size="lg"
                  asChild
                  className="group gap-2 rounded-full px-8 text-base bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <a href="mailto:official@knaptix.in">
                    Send Us a Message
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Button>
              </MagneticButton>
            </AnimatedSection>
          </div>

          {/* Right content - Contact card */}
          <AnimatedSection animation="slide-in-right" delay={200}>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 lg:p-10">
              {/* Background decoration */}
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

              <div className="relative space-y-6">
                {contactInfo.map((item, index) => (
                  <div
                    key={item.label}
                    className="group flex items-center gap-5 rounded-2xl border border-border bg-secondary/30 p-5 transition-all duration-300 hover:border-accent/30 hover:bg-secondary/50"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                      <item.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-lg font-medium text-foreground transition-colors duration-300 hover:text-accent"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-lg font-medium text-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
