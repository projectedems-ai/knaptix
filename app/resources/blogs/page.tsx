"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, BookOpen, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const blogs = [
  {
    title: "The Future of AI in Enterprise Automation",
    excerpt:
      "Discover how artificial intelligence is revolutionizing enterprise workflows and driving unprecedented efficiency gains.",
    author: "Krishna P. Shrivastava",
    date: "Dec 10, 2025",
    readTime: "8 min read",
    category: "AI & ML",
    image: "/ai-neural-network-abstract.jpg",
  },
  {
    title: "Building Scalable Blockchain Solutions for Real-World Assets",
    excerpt:
      "An in-depth look at how tokenization is transforming asset management and creating new opportunities for investors.",
    author: "Knaptix Team",
    date: "Dec 5, 2025",
    readTime: "12 min read",
    category: "Blockchain",
    image: "/blockchain-network-visualization.jpg",
  },
  {
    title: "IoT and Industry 4.0: A Complete Guide",
    excerpt:
      "Everything you need to know about implementing IoT solutions in manufacturing and industrial environments.",
    author: "Algorithm Team",
    date: "Nov 28, 2025",
    readTime: "15 min read",
    category: "IoT & Robotics",
    image: "/industrial-automation-robotics.jpg",
  },
  {
    title: "Modern UI/UX Design Principles for Enterprise Applications",
    excerpt: "How to create user-centric designs that drive adoption and improve productivity in enterprise software.",
    author: "Design Team",
    date: "Nov 20, 2025",
    readTime: "10 min read",
    category: "Design",
    image: "/modern-ui-design-patterns-and-components.jpg",
  },
  {
    title: "Cloud Migration Strategies: Best Practices for 2025",
    excerpt:
      "A comprehensive guide to planning and executing successful cloud migration projects with minimal downtime.",
    author: "DevOps Team",
    date: "Nov 15, 2025",
    readTime: "14 min read",
    category: "Cloud & DevOps",
    image: "/cloud-infrastructure-and-servers-abstract.jpg",
  },
  {
    title: "The Rise of Low-Code Automation Platforms",
    excerpt: "How low-code platforms are democratizing automation and enabling faster digital transformation.",
    author: "Knaptix Team",
    date: "Nov 8, 2025",
    readTime: "7 min read",
    category: "Automation",
    image: "/workflow-automation-diagram-visual.jpg",
  },
]

export default function BlogsPage() {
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
              <BookOpen className="h-10 w-10" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Blog</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground text-pretty">
              Insights, tutorials, and thought leadership from the Knaptix team. Stay updated on the latest in
              technology, innovation, and digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-accent/50 hover:shadow-xl"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                      {blog.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {blog.title}
                  </h2>
                  <p className="text-muted-foreground mb-4 flex-1 line-clamp-3">{blog.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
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
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Stay Updated</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Subscribe to our newsletter for the latest insights and updates from Knaptix Ventures.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="group gap-2 rounded-full px-10">
                <Link href="/contact">
                  Subscribe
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
