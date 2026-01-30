import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { Heart } from "lucide-react"

export const metadata = {
  title: "Healthcare Applications | Knaptix Ventures",
  description:
    "Healthcare applications focused on compliance, speed, and secure patient management for hospitals, clinics, telehealth brands, and healthtech startups.",
}

export default function HealthcarePage() {
  return (
    <SolutionPageTemplate
      icon={Heart}
      hero={{
        title: "Healthcare Applications",
        description:
          "Knaptix builds healthcare applications focused on compliance, speed, and secure patient management. Our systems support hospitals, clinics, telehealth brands, and healthtech startups.",
      }}
      overview="From patient management systems to AI-driven diagnostics, we focus on compliance, accuracy, and security, ensuring safe and reliable healthcare digital transformation."
      capabilities={[
        "Patient management systems",
        "Teleconsultation platforms",
        "AI-driven diagnostics modules",
        "Appointment and billing systems",
        "Pharmacy and lab integrations",
        "Insurance claim workflows",
      ]}
      features={[
        "Electronic Health Records (EHR)",
        "Scheduling automation",
        "Secure messaging and virtual care",
        "Insurance and claim workflow management",
        "Analytics for patient outcomes",
        "HIPAA-compliant architecture",
      ]}
      technologies={["HIPAA-ready architectures", "Python", "Node.js", "MySQL", "AWS Cloud", "AI diagnostic models"]}
      whyChoose="We focus on compliance, accuracy, and security, ensuring safe and reliable healthcare digital transformation with enterprise-grade protection for sensitive patient data."
      cta={{
        title: "Build your healthcare platform with enterprise-grade security and AI automation.",
        buttonText: "Get Started",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Do you build telemedicine applications?",
          answer: "Yes, including video consultation, prescriptions, and EMR modules.",
        },
        {
          question: "Is patient data secure?",
          answer: "We follow encryption standards and privacy protocols required in healthcare.",
        },
        {
          question: "Can the system integrate with lab and pharmacy networks?",
          answer: "Yes, through API-based integrations.",
        },
        {
          question: "Do you support hospital workflows?",
          answer: "Yes, OPD, IPD, billing, and staff management modules are available.",
        },
        {
          question: "Can AI be added for diagnostic support?",
          answer: "Yes, AI models can assist with predictions, classification, and reporting.",
        },
      ]}
    />
  )
}
