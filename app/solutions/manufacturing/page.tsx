import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { Factory } from "lucide-react"

export const metadata = {
  title: "Manufacturing Automation | Knaptix Ventures",
  description:
    "Industry 4.0 solutions that integrate robotics, IoT, AI, and workflow automation to optimize production efficiency and reduce downtime.",
}

export default function ManufacturingPage() {
  return (
    <SolutionPageTemplate
      icon={Factory}
      hero={{
        title: "Manufacturing Automation",
        description:
          "Knaptix develops Industry 4.0 solutions that integrate robotics, IoT, AI, and workflow automation to optimize production efficiency, reduce downtime, and streamline manufacturing operations.",
      }}
      overview="We combine robotics and software automation to create intelligent manufacturing systems built for efficiency and precision. From IoT-driven monitoring to predictive maintenance, we deliver smart factory solutions."
      capabilities={[
        "IoT-driven monitoring systems",
        "Robotics integration",
        "Predictive maintenance",
        "Smart factory dashboards",
        "Quality control automation",
        "Production line optimization",
      ]}
      features={[
        "Real-time sensor data tracking",
        "Machine health analytics",
        "Production line automation",
        "Automated reporting and alerts",
        "Integration with ERP and MES systems",
        "Energy consumption monitoring",
      ]}
      technologies={[
        "IoT hardware",
        "Robotics systems",
        "Python",
        "Node.js",
        "Cloud",
        "AI/ML",
        "Proprietary manufacturing automation engines",
      ]}
      whyChoose="We combine robotics and software automation to create intelligent manufacturing systems built for efficiency and precision with real-time monitoring capabilities."
      cta={{
        title: "Upgrade your manufacturing operations with IoT and AI-powered automation.",
        buttonText: "Get Started",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Can Knaptix integrate with existing factory machines?",
          answer: "Yes, through IoT sensors and PLC-level integrations.",
        },
        {
          question: "Do you provide real-time dashboards?",
          answer: "Yes, for machine performance, downtime, and operational metrics.",
        },
        {
          question: "Is predictive maintenance included?",
          answer: "Our AI systems forecast failures and reduce downtime.",
        },
        {
          question: "Can robotics be part of the automation setup?",
          answer: "Yes, including robotic arms, sorting bots, and conveyor systems.",
        },
        {
          question: "Do you support multiple sites?",
          answer: "Yes, with centralized cloud dashboards.",
        },
      ]}
    />
  )
}
