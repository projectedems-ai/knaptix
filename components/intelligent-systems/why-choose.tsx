import { Layers, Brain, Zap, TrendingUp, Shield } from "lucide-react"

const reasons = [
  {
    icon: Layers,
    title: "Full-stack Hardware + Software Expertise",
    description: "We handle everything — from circuits to cloud dashboards to AI brains.",
  },
  {
    icon: Brain,
    title: "AI-Driven Robotics",
    description: "Our robotics is powered by vision, intelligence, and automation.",
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    description: "Fast development cycles with real hardware testing.",
  },
  {
    icon: TrendingUp,
    title: "Scalability & Manufacturing Support",
    description: "From prototype to pilot to mass production.",
  },
  {
    icon: Shield,
    title: "Security & Reliability",
    description: "Enterprise-grade security for IoT ecosystems.",
  },
]

export function WhyChooseRoboticsSection() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Why Knaptix</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            Why Choose Knaptix for Robotics & IoT?
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className={`rounded-2xl border border-border bg-card p-8 shadow-sm ${
                index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <reason.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">{reason.title}</h3>
              <p className="mt-2 text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
