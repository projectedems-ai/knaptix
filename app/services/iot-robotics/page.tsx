import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Cpu } from "lucide-react"

export const metadata = {
  title: "IoT & Robotics Engineering | Knaptix Ventures",
  description:
    "Engineering intelligent devices & autonomous robotics systems. IoT solutions, industrial automation, and edge AI.",
}

export default function IoTRoboticsPage() {
  return (
    <ServicePageTemplate
      icon={Cpu}
      hero={{
        title: "Engineering Intelligent Devices & Autonomous Robotics Systems",
        description:
          "Build connected devices, industrial automation systems, and smart robotics solutions that transform operations and enable intelligent decision-making.",
        primaryCta: "Build an IoT/Robotics Solution",
        primaryCtaHref: "/quote",
        secondaryCta: "Technical Consultation",
        secondaryCtaHref: "/contact",
      }}
      offerings={{
        title: "Solutions",
        items: [
          "IoT Device Engineering (Sensors, Firmware, Gateways)",
          "Robotics Automation (Industrial, Autonomous, Collaborative)",
          "Edge AI Systems (On-device inference)",
          "Industrial IoT Platforms (Machine monitoring, Predictive maintenance)",
          "Smart City & Smart Infrastructure IoT systems",
          "Custom Hardware Development",
        ],
      }}
      features={[
        "Real-time monitoring & cloud sync",
        "Robotics motion planning & autonomous navigation",
        "Secure IoT protocols (MQTT, LoRa, BLE, NB-IoT)",
        "Hardware + software + AI integration",
        "Safety certifications & compliance engineering",
        "Edge computing capabilities",
      ]}
      process={{
        title: "Our Process",
        steps: [
          "Requirements & Feasibility Study",
          "Hardware & System Design",
          "Firmware Development",
          "Prototype & Testing",
          "Cloud Integration",
          "Production & Deployment",
        ],
      }}
      whyChoose={[
        "Full-stack hardware-software expertise",
        "Experience in manufacturing, logistics, automotive",
        "Custom robotics prototypes & large-scale automation",
        "AI integration capabilities",
      ]}
      faqs={[
        {
          question: "Can you develop both hardware and software for IoT?",
          answer: "Yes - we engineer devices, firmware, cloud systems, dashboards, and AI models.",
        },
        {
          question: "Do you build robotics prototypes?",
          answer: "Yes - from proof-of-concept to production-ready machines.",
        },
        {
          question: "Can IoT systems work without internet?",
          answer: "Yes - through edge computing and local communication protocols.",
        },
        {
          question: "How secure are your IoT systems?",
          answer: "We implement encryption, role-based access, and secure communication protocols.",
        },
        {
          question: "Do you integrate IoT with AI?",
          answer: "Absolutely - anomaly detection, forecasting, CV, and autonomous control.",
        },
      ]}
      finalCta={{
        title: "From prototypes to full-scale automation - we engineer the future.",
        buttonText: "Start Your Robotics Project",
        buttonHref: "/quote",
      }}
    />
  )
}
