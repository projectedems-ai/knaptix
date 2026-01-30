import { Brain, Sparkles, Bot } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const aiData = [
  {
    icon: Brain,
    title: "AI Frameworks",
    items: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras"],
  },
  {
    icon: Sparkles,
    title: "AI Capabilities",
    items: [
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Speech Recognition",
      "Recommendation Systems",
      "Predictive Analytics",
    ],
  },
  {
    icon: Bot,
    title: "Generative AI",
    items: ["LLMs (LLaMA, GPT-based models)", "LangChain", "Vector Databases (Pinecone, FAISS, Weaviate)"],
  },
]

export function AISection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Intelligence</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            AI, Machine Learning & Data Science
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {aiData.map((category) => (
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
