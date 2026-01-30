import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { Truck } from "lucide-react"

export const metadata = {
  title: "Logistics & Supply Chain | Knaptix Ventures",
  description:
    "Smart logistics and supply chain systems that improve tracking, routing, warehouse operations, and fleet efficiency.",
}

export default function LogisticsPage() {
  return (
    <SolutionPageTemplate
      icon={Truck}
      hero={{
        title: "Logistics & Supply Chain",
        description:
          "Knaptix builds smart logistics and supply chain systems that improve tracking, routing, warehouse operations, and fleet efficiency.",
      }}
      overview="We design logistics systems that reduce operational burden and increase delivery accuracy through data automation, AI-powered routing, and real-time tracking."
      capabilities={[
        "Fleet and route optimization",
        "Warehouse automation",
        "Inventory and order management",
        "IoT-based tracking systems",
        "Partner/vendor portal systems",
        "Last-mile delivery optimization",
      ]}
      features={[
        "Real-time GPS tracking",
        "Automated stock updates",
        "Smart routing using AI",
        "Forecasting and demand planning",
        "Delivery management modules",
        "Multi-carrier integration",
      ]}
      technologies={["GPS APIs", "IoT devices", "Python", "Node.js", "Cloud Deployments", "AI forecasting models"]}
      whyChoose="We design logistics systems that reduce operational burden and increase delivery accuracy through data automation and AI-powered optimization."
      cta={{
        title: "Optimize your logistics workflow with intelligent automation solutions.",
        buttonText: "Get Started",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Can Knaptix build a complete logistics management platform?",
          answer: "Yes, covering end-to-end fleet, routing, warehouse, and delivery workflows.",
        },
        {
          question: "Do you integrate IoT devices for tracking?",
          answer: "Yes, including RFID, GPS, and sensor-based systems.",
        },
        {
          question: "Is warehouse automation available?",
          answer: "Yes, with inventory scanning, order picking, and automated stock updates.",
        },
        {
          question: "Can the system forecast demand?",
          answer: "AI models help predict demand and optimize inventory levels.",
        },
        {
          question: "Do you support multi-location operations?",
          answer: "Yes, with centralized dashboards for all warehouses and fleets.",
        },
      ]}
    />
  )
}
