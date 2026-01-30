import { FileText, ShoppingCart, BarChart3, Shield, TestTube } from "lucide-react"

const otherTech = [
  {
    icon: FileText,
    title: "CMS & Low-Code Platforms",
    cms: ["WordPress", "Shopify", "Webflow", "Strapi"],
    lowCode: ["Bubble.io", "OutSystems", "Retool"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Technologies",
    items: ["Shopify", "WooCommerce", "Magento", "Headless Commerce (Shopify + React / Next.js)"],
  },
  {
    icon: BarChart3,
    title: "Big Data & Analytics",
    items: ["Apache Spark", "Hadoop", "Kafka", "ElasticSearch"],
  },
  {
    icon: Shield,
    title: "Security & Authentication",
    items: ["OAuth 2.0", "JWT", "Auth0", "Firebase Auth", "IAM (AWS / Azure)"],
  },
  {
    icon: TestTube,
    title: "Testing & Quality Assurance",
    items: ["Jest", "Cypress", "Selenium", "Postman"],
  },
]

export function OtherTechSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">More Technologies</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Additional Tech Expertise</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherTech.map((category) => (
            <div key={category.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <category.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{category.title}</h3>
              {"cms" in category ? (
                <div className="mt-4 space-y-3">
                  <div>
                    <p className="text-xs font-medium uppercase text-muted-foreground">CMS</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {category.cms.map((item) => (
                        <span key={item} className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase text-muted-foreground">Low-Code</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {category.lowCode.map((item) => (
                        <span key={item} className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span key={item} className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
