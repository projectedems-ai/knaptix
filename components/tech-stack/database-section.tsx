import { Database, Zap, BarChart3 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const dbData = [
  {
    icon: Database,
    title: "Relational Databases",
    items: ["MySQL", "PostgreSQL", "Oracle DB", "Microsoft SQL Server"],
  },
  {
    icon: Database,
    title: "NoSQL Databases",
    items: ["MongoDB", "Cassandra", "DynamoDB", "Firestore"],
  },
  {
    icon: Zap,
    title: "Caching & Realtime",
    items: ["Redis", "Memcached"],
  },
  {
    icon: BarChart3,
    title: "Data Warehousing",
    items: ["Snowflake", "Google BigQuery", "Amazon Redshift"],
  },
]

export function DatabaseSection() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Storage</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Databases & Storage Systems</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dbData.map((category) => (
            <Card key={category.title} className="border-border">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <category.icon className="h-5 w-5 text-accent" />
                </div>
                <CardTitle className="mt-4 text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground">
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
