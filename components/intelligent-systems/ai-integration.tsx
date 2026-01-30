import { Eye, Mic, Brain, Sparkles } from "lucide-react"

const aiCapabilities = [
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Object detection, tracking, OCR, segmentation",
  },
  {
    icon: Mic,
    title: "NLP-based Voice Control",
    description: "Voice commands for robotics systems",
  },
  {
    icon: Brain,
    title: "Predictive Behavior Analysis",
    description: "Anticipate and respond to patterns",
  },
  {
    icon: Sparkles,
    title: "Reinforcement Learning",
    description: "Self-learning autonomous systems",
  },
]

export function AIIntegrationSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-sm font-medium uppercase tracking-wider text-accent">Intelligence</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">AI Integration in Robotics & IoT</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We integrate AI directly into hardware systems to make them self-learning, adaptive, and autonomous.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              This creates robotics solutions that can "see," "listen," "think," and "act" — enabling truly intelligent
              automation for any industry.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {aiCapabilities.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
