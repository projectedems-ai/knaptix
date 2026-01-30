"use client"

import { motion } from "framer-motion"
import { FileText, Code, Database, Cloud, Brain, Cpu, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const docCategories = [
  {
    title: "Getting Started",
    description: "Quick start guides and onboarding documentation for new projects.",
    icon: FileText,
    links: ["Project Setup", "Configuration Guide", "Best Practices", "FAQ"],
  },
  {
    title: "API Reference",
    description: "Complete API documentation for all Knaptix products and services.",
    icon: Code,
    links: ["REST APIs", "GraphQL APIs", "Webhooks", "Authentication"],
  },
  {
    title: "Database Integration",
    description: "Guides for database setup, migrations, and optimization.",
    icon: Database,
    links: ["MySQL Setup", "MongoDB Guide", "Redis Configuration", "Data Migration"],
  },
  {
    title: "Cloud Deployment",
    description: "Documentation for deploying applications on various cloud platforms.",
    icon: Cloud,
    links: ["AWS Deployment", "GCP Setup", "Azure Guide", "CI/CD Pipelines"],
  },
  {
    title: "AI/ML Integration",
    description: "Guides for integrating AI and machine learning capabilities.",
    icon: Brain,
    links: ["Model Training", "API Integration", "Data Pipelines", "Optimization"],
  },
  {
    title: "IoT & Robotics",
    description: "Technical documentation for IoT devices and robotics systems.",
    icon: Cpu,
    links: ["Device Setup", "Firmware Guide", "Communication Protocols", "Edge Computing"],
  },
]

export default function DocumentationPage() {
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
              <FileText className="h-10 w-10" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Documentation</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground text-pretty">
              Comprehensive technical documentation, guides, and references for all Knaptix products and services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Documentation Categories */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {docCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <category.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{category.title}</h3>
                <p className="text-muted-foreground mb-6">{category.description}</p>
                <ul className="space-y-2">
                  {category.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                      >
                        <ArrowUpRight className="h-3 w-3" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Need Help?</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Can not find what you are looking for? Our support team is here to help.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="group gap-2 rounded-full px-10">
                <Link href="/contact">
                  Contact Support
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
