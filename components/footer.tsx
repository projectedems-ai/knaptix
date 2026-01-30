"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const navigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "Tech Stack", href: "/tech-stack" },
    { name: "Intelligent Systems", href: "/intelligent-systems" },
    { name: "Contact", href: "/#contact" },
  ],
  services: [
    { name: "Custom Software", href: "/#services" },
    { name: "AI Solutions", href: "/#services" },
    { name: "Web Development", href: "/#services" },
    { name: "Blockchain", href: "/#services" },
  ],
}

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card">
      {/* Background decoration */}
      <div className="absolute left-1/2 top-0 -z-10 h-[200px] w-[400px] -translate-x-1/2 rounded-full bg-accent/5 blur-[80px]" />

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-foreground transition-transform duration-300 group-hover:scale-110">
                <span className="text-2xl font-bold text-background">K</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Knaptix<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="max-w-md text-muted-foreground">
              Knaptix Ventures is a technology-first software development company helping startups, enterprises, and
              brands build intelligent, scalable, and future-ready digital products.
            </p>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <span className="text-accent">Email:</span>
                <a href="mailto:official@knaptix.in" className="hover:text-foreground transition-colors">
                  official@knaptix.in
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-accent">Website:</span>
                <a
                  href="https://www.knaptix.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  www.knaptix.in
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-accent">Location:</span>
                Pune, Maharashtra, India
              </p>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Navigation</h3>
            <ul className="mt-6 space-y-4">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-muted-foreground transition-colors duration-300 hover:text-foreground"
                  >
                    {item.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Services</h3>
            <ul className="mt-6 space-y-4">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-muted-foreground transition-colors duration-300 hover:text-foreground"
                  >
                    {item.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Knaptix Ventures Private Limited. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
