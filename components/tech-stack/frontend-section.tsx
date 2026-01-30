import { Monitor, Smartphone, Paintbrush } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const frontendData = [
  {
    icon: Monitor,
    title: "JavaScript Frameworks & Libraries",
    items: [
      { name: "React.js", desc: "Industry leader for scalable web apps and SaaS platforms" },
      { name: "Next.js", desc: "SEO-optimized, enterprise-grade React framework" },
      { name: "Vue.js", desc: "Lightweight, fast, and flexible UI framework" },
      { name: "Angular", desc: "Enterprise-ready framework by Google" },
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile App Technologies",
    items: [
      { name: "React Native", desc: "Cross-platform apps (Android & iOS)" },
      { name: "Flutter", desc: "Google's UI toolkit for high-performance mobile apps" },
      { name: "Swift", desc: "Native iOS development" },
      { name: "Kotlin", desc: "Native Android development" },
    ],
  },
  {
    icon: Paintbrush,
    title: "UI & Styling",
    items: [
      { name: "Tailwind CSS", desc: "Utility-first CSS framework" },
      { name: "Bootstrap", desc: "Popular CSS framework" },
      { name: "Material UI", desc: "React component library" },
      { name: "Ant Design", desc: "Enterprise-class UI design language" },
    ],
  },
]

export function FrontendSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Client-Side</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Frontend Technologies</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {frontendData.map((category) => (
            <Card key={category.title} className="border-border">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <span className="font-medium text-foreground">{item.name}</span>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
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
