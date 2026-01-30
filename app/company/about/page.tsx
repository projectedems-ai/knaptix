"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Target, Eye, Lightbulb, Users, Code, Brain, Cpu, Cloud } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const expertise = [
  { name: "Full-stack Engineering", icon: Code },
  { name: "Custom AI Model Development", icon: Brain },
  { name: "Scalable Cloud Architecture", icon: Cloud },
  { name: "Blockchain Systems", icon: Cpu },
  { name: "IoT Hardware Integration", icon: Cpu },
  { name: "Robotic Automation", icon: Cpu },
  { name: "Enterprise SaaS Products", icon: Code },
]

const industries = [
  "EdTech",
  "Fintech",
  "E-commerce",
  "Real Estate",
  "Manufacturing",
  "Healthcare",
  "Government",
  "Logistics",
]

export default function AboutPage() {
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
              <Users className="h-10 w-10" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">About Us</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground text-pretty">
              Knaptix Ventures is a technology-driven innovation company specializing in advanced software development,
              AI automation, robotics engineering, and enterprise-scale digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-6">
                <Target className="h-7 w-7" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Established with the mission to build intelligent and sustainable technological ecosystems, Knaptix
                functions as a parent organization overseeing high-performance subsidiaries in creative production,
                robotics, and marketing.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-6">
                <Eye className="h-7 w-7" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We design, build, and deploy solutions that empower organizations to optimize operations, accelerate
                growth, and transition seamlessly into a technology-first future.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Our Expertise</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Our expertise spans across cutting-edge technologies and methodologies.
            </p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {expertise.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="font-medium text-foreground">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold sm:text-4xl">Industries We Serve</h2>
            <p className="mx-auto mt-4 max-w-2xl opacity-80">
              We collaborate with businesses across industries to create intelligent systems that deliver measurable
              impact.
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((industry, index) => (
              <motion.span
                key={industry}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="rounded-full bg-background/10 backdrop-blur-sm px-6 py-3 text-sm font-medium border border-background/20 hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
              >
                {industry}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Lightbulb className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-8">Our Philosophy</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our philosophy is rooted in engineering excellence, human-centered design, and scalable innovation. At
              Knaptix Ventures, we believe in creating technology that empowers industries, transforms experiences, and
              shapes the digital future.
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
              Ready to transform your business?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Partner with Knaptix Ventures to leverage cutting-edge technology and accelerate your digital
              transformation journey.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="group gap-2 rounded-full px-10 text-lg">
                <Link href="/contact">
                  Get in Touch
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
