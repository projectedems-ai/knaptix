import { SubsidiaryPageTemplate } from "@/components/ui/subsidiary-page-template"
import { Bot } from "lucide-react"

export const metadata = {
  title: "Algorithm - Robotics & IoT Company | Knaptix Ventures",
  description:
    "Robotics and IoT division focused on building intelligent, automation-driven systems for industries, research, and consumer applications.",
}

export default function AlgorithmPage() {
  return (
    <SubsidiaryPageTemplate
      icon={Bot}
      hero={{
        title: "Algorithm",
        tagline: "Robotics & IoT Innovation",
        description:
          "Algorithm is the robotics and IoT division of Knaptix Ventures, focused on building intelligent, automation-driven systems for industries, research, and consumer applications. Our mission is to create next-generation robotic solutions that enhance efficiency, safety, and productivity.",
      }}
      about="From autonomous systems to industrial robotics, Algorithm combines engineering excellence with cutting-edge technology. Our team of roboticists, engineers, and AI specialists work to solve complex challenges through precision hardware, smart algorithms, and seamless human-machine interaction."
      services={[
        "Industrial Robotics",
        "IoT Systems & Smart Automation",
        "Autonomous Machine Design",
        "AI-powered Embedded Systems",
        "Robotics R&D and Prototyping",
        "Sensor Networks & Control Systems",
        "Custom Automation for Enterprises",
      ]}
      whyChoose={[
        "Engineering-driven innovation",
        "Scalable and industry-ready hardware",
        "Research-focused development",
        "Deep expertise in AI, ML, and embedded systems",
      ]}
      website="https://algorithm.co"
    />
  )
}
