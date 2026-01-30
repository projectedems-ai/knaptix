"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Cloud, Brain, Cpu, Megaphone, Users, Handshake } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const partnerTypes = [
  { name: "Cloud service providers", icon: Cloud },
  { name: "AI/ML research institutions", icon: Brain },
  { name: "Robotics and IoT hardware manufacturers", icon: Cpu },
  { name: "Marketing and creative agencies", icon: Megaphone },
  { name: "Enterprise technology consultants", icon: Users },
]

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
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
              <Handshake className="h-10 w-10" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Partners</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground text-pretty">
              Knaptix Ventures collaborates with industry-leading technology providers, enterprises, academic
              institutions, and innovation-driven organizations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partner Ecosystem */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Our Partner Ecosystem</h2>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partnerTypes.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <partner.icon className="h-7 w-7" />
                </div>
                <span className="text-lg font-medium text-foreground">{partner.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold sm:text-4xl mb-8">Why Partner With Us</h2>
            <p className="text-lg opacity-80 leading-relaxed">
              Partnering with Knaptix enables organizations to leverage advanced engineering resources, innovation
              teams, and future-ready technology capabilities. We believe strong partnerships amplify impact, accelerate
              innovation, and deliver transformative results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-accent/10 via-background to-accent/5">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
              Interested in becoming a partner?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Join our ecosystem and let us create transformative solutions together.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="group gap-2 rounded-full px-10 text-lg">
                <Link href="/contact">
                  Become a Partner
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
