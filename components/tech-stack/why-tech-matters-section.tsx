import { Globe, Building2, TrendingUp, Shield, Users } from "lucide-react"

const reasons = [
  { icon: Globe, text: "Globally adopted" },
  { icon: Building2, text: "Enterprise-trusted" },
  { icon: TrendingUp, text: "Highly scalable" },
  { icon: Shield, text: "Secure & future-ready" },
  { icon: Users, text: "Supported by strong developer ecosystems" },
]

export function WhyTechMattersSection() {
  return (
    <section className="bg-primary py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">Why These Tech Stacks Matter</h2>
          <p className="mt-4 text-primary-foreground/80">
            These technologies enable faster development, long-term stability, and seamless scaling.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {reasons.map((reason) => (
            <div key={reason.text} className="flex items-center gap-3">
              <reason.icon className="h-6 w-6 text-primary-foreground/80" />
              <span className="font-medium text-primary-foreground">{reason.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
