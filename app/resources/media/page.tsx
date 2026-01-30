"use client"

import { motion } from "framer-motion"
import { Newspaper, Calendar, ExternalLink, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const pressReleases = [
  {
    title: "Knaptix Ventures Launches AI-Powered Enterprise Automation Platform",
    date: "December 2025",
    source: "Tech Crunch",
    excerpt:
      "Knaptix Ventures announces the launch of its next-generation enterprise automation platform powered by advanced AI.",
  },
  {
    title: "Algorithm Division Unveils New Industrial Robotics Line",
    date: "November 2025",
    source: "Robotics Today",
    excerpt:
      "The robotics division of Knaptix Ventures introduces innovative industrial robotics solutions for manufacturing.",
  },
  {
    title: "Knaptix Partners with Leading Cloud Providers for Global Expansion",
    date: "October 2025",
    source: "Cloud Computing News",
    excerpt: "Strategic partnerships with major cloud providers to expand Knaptix services globally.",
  },
  {
    title: "Imbalanced Studio Wins Creative Excellence Award",
    date: "September 2025",
    source: "Creative Review",
    excerpt: "The video production subsidiary of Knaptix Ventures receives recognition for outstanding brand content.",
  },
]

const mediaFeatures = [
  {
    title: "Forbes: Top 10 Tech Companies to Watch in 2025",
    date: "December 2025",
    type: "Feature",
  },
  {
    title: "Bloomberg: The Rise of AI-First Companies",
    date: "November 2025",
    type: "Interview",
  },
  {
    title: "Wired: How Knaptix is Transforming Enterprise Tech",
    date: "October 2025",
    type: "Profile",
  },
  {
    title: "TechRadar: Best Blockchain Solutions 2025",
    date: "September 2025",
    type: "Ranking",
  },
]

export default function MediaPage() {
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
              <Newspaper className="h-10 w-10" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Media & Press</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground text-pretty">
              Latest news, press releases, and media coverage about Knaptix Ventures and its subsidiaries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Press Releases</h2>
          </motion.div>
          <div className="grid gap-6">
            {pressReleases.map((release, index) => (
              <motion.article
                key={release.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {release.date}
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                      {release.source}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors mb-2">
                    {release.title}
                  </h3>
                  <p className="text-muted-foreground">{release.excerpt}</p>
                </div>
                <Button variant="outline" className="gap-2 rounded-full shrink-0 bg-transparent">
                  Read More
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Media Features */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Featured In</h2>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mediaFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
              >
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  {feature.type}
                </span>
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-accent/10 via-background to-accent/5">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Press Inquiries</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              For media inquiries, interviews, or press kit requests, please contact our communications team.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="group gap-2 rounded-full px-10">
                <Link href="/contact">
                  Contact Press Team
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
