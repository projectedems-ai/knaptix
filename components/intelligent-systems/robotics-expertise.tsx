import { Bot, Factory, Cpu } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const roboticsData = [
  {
    icon: Bot,
    title: "Autonomous Robotics Systems",
    description:
      "We design autonomous robotic solutions that operate with minimal human intervention using Computer Vision, Path Planning Algorithms, Motion Control, Sensor Fusion, and AI Decision Engines.",
    applications: [
      "Autonomous delivery robots",
      "AI-powered surveillance bots",
      "Warehouse & logistics automation",
      "Agriculture automation robots",
    ],
  },
  {
    icon: Factory,
    title: "Industrial Automation & Mechatronics",
    description:
      "We engineer automation systems that enhance speed, accuracy, and efficiency. Our automation solutions ensure high precision and reduce operational downtime.",
    applications: [
      "Robotic Arms",
      "CNC integrations",
      "Pick-and-Place systems",
      "Conveyor automation",
      "Machine monitoring systems",
    ],
  },
  {
    icon: Cpu,
    title: "Embedded Systems Development",
    description:
      "We build embedded hardware and firmware for intelligent devices. Our embedded engineering delivers fast, energy-efficient, and reliable systems.",
    applications: [
      "Microcontroller & Microprocessor development (ESP32, STM32, Arduino, Raspberry Pi)",
      "Real-time systems",
      "Low-level driver development",
      "Communication protocols (UART, SPI, I2C, CAN)",
    ],
  },
]

export function RoboticsExpertiseSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-accent">Robotics</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Our Robotics Expertise</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {roboticsData.map((item) => (
            <Card key={item.title} className="border-border">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <item.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="mt-4">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm font-medium text-foreground">Applications:</p>
                <ul className="space-y-2">
                  {item.applications.map((app) => (
                    <li key={app} className="flex items-start text-sm text-muted-foreground">
                      <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {app}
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
