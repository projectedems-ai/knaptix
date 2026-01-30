"use client"

import { motion } from "framer-motion"
import { FileText, Download, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const whitepapers = [
  {
    title: "The State of AI in Enterprise 2025",
    description:
      "A comprehensive analysis of how enterprises are adopting AI technologies and the impact on business operations.",
    pages: "42 pages",
    category: "AI & ML",
  },
  {
    title: "Blockchain for Real-World Assets: A Technical Deep Dive",
    description: "Technical whitepaper exploring the architecture and implementation of RWA tokenization platforms.",
    pages: "56 pages",
    category: "Blockchain",
  },
  {
    title: "Industry 4.0: The Future of Manufacturing",
    description: "Research paper on IoT, robotics, and automation trends reshaping the manufacturing industry.",
    pages: "38 pages",
    category: "IoT & Robotics",
  },
  {
    title: "Cloud-Native Architecture Best Practices",
    description: "Guidelines and patterns for building scalable, resilient applications in the cloud.",
    pages: "45 pages",
    category: "Cloud & DevOps",
  },
  {
    title: "Enterprise Automation: ROI Analysis and Implementation Guide",
    description: "Data-driven analysis of automation ROI with practical implementation strategies.",
    pages: "32 pages",
    category: "Automation",
  },
  {
    title: "Cybersecurity in the Age of AI",
    description: "Exploring AI-powered security solutions and emerging threats in the digital landscape.",
    pages: "48 pages",
    category: "Security",
  },
]

export default function WhitepapersPage() {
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
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Whitepapers</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground text-pretty">
              In-depth research papers and technical reports on emerging technologies, industry trends, and best
              practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Whitepapers Grid */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {whitepapers.map((paper, index) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    {paper.category}
                  </span>
                  <span className="text-sm text-muted-foreground">{paper.pages}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {paper.title}
                </h3>
                <p className="text-muted-foreground mb-6 flex-1">{paper.description}</p>
                <Button variant="outline" className="gap-2 rounded-full w-fit bg-transparent">
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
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
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Want Custom Research?</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              We can provide custom research and analysis tailored to your specific industry and business needs.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="group gap-2 rounded-full px-10">
                <Link href="/contact">
                  Request Custom Research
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
