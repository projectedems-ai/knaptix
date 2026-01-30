import { Building2, Rocket, Building } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const useCases = [
  {
    icon: Building2,
    title: "Businesses & Enterprises",
    items: [
      "Manufacturing automation",
      "Robotics for supply chain",
      "IoT for energy management",
      "Smart infrastructure",
    ],
  },
  {
    icon: Rocket,
    title: "Startups",
    items: [
      "Innovative IoT consumer products",
      "Robotics prototypes",
      "Smart wearable technology",
      "Home automation systems",
    ],
  },
  {
    icon: Building,
    title: "Smart Cities & Public Sector",
    items: ["Smart parking", "Traffic & environmental monitoring", "Waste management automation"],
  },
]

export function UseCasesSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-accent">Applications</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Use Cases We Build For</h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {useCases.map((useCase) => (
            <Card key={useCase.title} className="border-border">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <useCase.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="mt-4">{useCase.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {useCase.items.map((item) => (
                    <li key={item} className="flex items-center text-muted-foreground">
                      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
