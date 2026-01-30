import { Cloud, Settings, Code } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const cloudData = [
  {
    icon: Cloud,
    title: "Cloud Providers",
    items: ["Amazon Web Services (AWS)", "Microsoft Azure", "Google Cloud Platform (GCP)"],
  },
  {
    icon: Settings,
    title: "DevOps & CI/CD",
    items: ["Docker", "Kubernetes", "GitHub Actions", "GitLab CI/CD", "Jenkins"],
  },
  {
    icon: Code,
    title: "Infrastructure as Code",
    items: ["Terraform", "AWS CloudFormation"],
  },
]

export function CloudSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Infrastructure</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Cloud Platforms & DevOps</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {cloudData.map((category) => (
            <Card key={category.title} className="border-border">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center text-muted-foreground">
                      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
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
