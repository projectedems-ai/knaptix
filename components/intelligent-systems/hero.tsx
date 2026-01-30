import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Cog, Wifi, Cpu } from "lucide-react"

export function IntelligentSystemsHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-accent/10 to-background py-20 lg:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-accent">Robotics & IoT Development</span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Building Intelligent Hardware Systems for the Future
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            At Knaptix Ventures, we combine software engineering, robotics, embedded systems, and IoT to build smart,
            automated, and autonomous hardware solutions. Our robotics and IoT division focuses on designing systems
            that connect the digital and physical worlds — enabling machines to sense, think, and act intelligently.
          </p>
          <p className="mt-4 text-pretty text-muted-foreground">
            Whether you are building an industrial automation system, consumer robotics product, smart city solution, or
            AI-powered hardware, Knaptix provides end-to-end development, from concept to deployment.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/#contact">
                Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <Cog className="h-6 w-6 text-accent" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">Robotics Systems</h3>
            <p className="mt-2 text-sm text-muted-foreground">Autonomous and industrial robotics solutions</p>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Wifi className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">IoT Solutions</h3>
            <p className="mt-2 text-sm text-muted-foreground">Connected devices and smart ecosystems</p>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <Cpu className="h-6 w-6 text-accent" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">Embedded Systems</h3>
            <p className="mt-2 text-sm text-muted-foreground">Custom firmware and hardware integration</p>
          </div>
        </div>
      </div>
    </section>
  )
}
