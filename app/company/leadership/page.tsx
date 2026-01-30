"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const leaders = [
  {
    name: "Krishna P. Shrivastava",
    role: "Founder & CEO",
    description:
      "Leads the technological vision and innovation roadmap for the company. With a strong background in AI systems, product development, and enterprise automation, Krishna drives the strategic direction, partnerships, and high-impact technology initiatives across all subsidiaries.",
    image: "/professional-male-ceo.png",
  },
  {
    name: "Himanshu",
    role: "Co-Founder",
    description:
      "Oversees operational efficiency, organizational development, and cross-team project execution. Ensures smooth delivery of software and enterprise solutions.",
    image: "/professional-male-co-founder-portrait.jpg",
  },
  {
    name: "Harshit",
    role: "Chief Marketing Officer",
    description:
      "Heads global marketing, brand strategy, and demand generation for Knaptix and its subsidiaries. Builds market positioning and growth strategies across digital and enterprise sectors.",
    image: "/professional-cmo-portrait.png",
  },
]

export default function LeadershipPage() {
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
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Leadership</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground text-pretty">
              Knaptix Ventures is led by a multidisciplinary leadership team with expertise across technology, product
              development, AI, robotics, and business strategy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leaders Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:gap-16">
            {leaders.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col gap-8 lg:gap-12 ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"}`}
              >
                <div className="lg:w-1/3">
                  <div className="relative overflow-hidden rounded-2xl bg-secondary aspect-square">
                    <img
                      src={leader.image || "/placeholder.svg"}
                      alt={leader.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                  </div>
                </div>
                <div className="lg:w-2/3 flex flex-col justify-center">
                  <p className="text-accent font-medium mb-2">{leader.role}</p>
                  <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">{leader.name}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">{leader.description}</p>
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="#"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  </div>
                </div>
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
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
              Want to join our team?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              We are always looking for talented individuals to help us build the future of technology.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="group gap-2 rounded-full px-10 text-lg">
                <Link href="/company/careers">
                  View Open Positions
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
