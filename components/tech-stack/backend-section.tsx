import { Server } from "lucide-react"

const backendTech = [
  { name: "Node.js", desc: "High-performance, real-time backend systems" },
  { name: "Express.js / NestJS", desc: "Scalable API architectures" },
  { name: "Python (Django, FastAPI, Flask)", desc: "Data-driven & AI-backed systems" },
  { name: "Java (Spring Boot)", desc: "Enterprise-grade backend solutions" },
  { name: "PHP (Laravel)", desc: "CMS and web platforms" },
  { name: ".NET (C#)", desc: "Secure enterprise and government systems" },
  { name: "Go (Golang)", desc: "High-speed microservices" },
]

export function BackendSection() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Server-Side</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Backend Technologies</h2>
          <p className="mt-2 text-muted-foreground">Runtime & Frameworks</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {backendTech.map((tech) => (
            <div key={tech.name} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Server className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{tech.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
