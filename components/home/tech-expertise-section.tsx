"use client"

import { AnimatedSection } from "@/components/ui/animated-section"
import { cn } from "@/lib/utils"

const techCategories = [
  {
    title: "Frontend",
    technologies: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Backend",
    technologies: ["Node.js", "Python", "Express", "FastAPI", "GraphQL"],
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "AI/ML",
    technologies: ["TensorFlow", "PyTorch", "OpenAI", "LangChain", "Custom Models"],
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Databases",
    technologies: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Firebase"],
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Cloud & DevOps",
    technologies: ["AWS", "Vercel", "Docker", "Kubernetes", "CI/CD"],
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    title: "Blockchain",
    technologies: ["Solidity", "Ethereum", "Web3.js", "Smart Contracts", "IPFS"],
    color: "from-indigo-500/20 to-violet-500/20",
  },
]

export function TechExpertiseSection() {
  return (
    <section className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <AnimatedSection animation="fade-in-up">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Technology Stack</span>
          </AnimatedSection>
          <AnimatedSection animation="fade-in-up" delay={100}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Our Tech Expertise<span className="text-accent">.</span>
            </h2>
          </AnimatedSection>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((category, index) => (
            <AnimatedSection key={category.title} animation="scale-in" delay={100 + index * 100}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-accent/30 card-hover">
                {/* Gradient background on hover */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    category.color,
                  )}
                />

                <div className="relative">
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.technologies.map((tech, techIndex) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-accent/50 hover:text-foreground"
                        style={{ transitionDelay: `${techIndex * 50}ms` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
