import { Smartphone, Factory, Cloud } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const iotData = [
  {
    icon: Smartphone,
    title: "Smart Device Development",
    description:
      "We transform everyday objects into connected, intelligent, data-driven devices. We create hardware + app ecosystems for seamless user experience.",
    features: [
      "Smart Home Devices",
      "Smart Wearables",
      "IoT-enabled consumer electronics",
      "Real-time monitoring systems",
    ],
  },
  {
    icon: Factory,
    title: "Industrial IoT (IIoT)",
    description:
      "We build enterprise-grade IoT systems that improve production and operational intelligence. Our IIoT solutions reduce downtime and unlock deep operational insights.",
    features: [
      "Machine-to-machine communication (M2M)",
      "Sensor networks",
      "Predictive maintenance systems",
      "Factory automation IoT dashboards",
      "Energy and resource monitoring",
    ],
  },
  {
    icon: Cloud,
    title: "IoT Cloud & Platform Development",
    description:
      "We build IoT platforms that support real-time data streaming, device management, and analytics. This enables businesses to scale their IoT devices globally.",
    features: [
      "MQTT, CoAP, HTTP protocols",
      "IoT cloud systems on AWS, Azure, and GCP",
      "Digital Twins",
      "Real-time dashboards",
      "OTA (over-the-air) firmware updates",
    ],
  },
]

export function IoTDevelopmentSection() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">IoT</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            IoT (Internet of Things) Development
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {iotData.map((item) => (
            <Card key={item.title} className="border-border bg-card">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start text-sm text-muted-foreground">
                      <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {feature}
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
