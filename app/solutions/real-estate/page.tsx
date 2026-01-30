import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { Building2 } from "lucide-react"

export const metadata = {
  title: "Real Estate Automation | Knaptix Ventures",
  description:
    "Automation-driven solutions for real estate developers, agencies, and property management firms. Streamline sales, operations, and customer engagement.",
}

export default function RealEstatePage() {
  return (
    <SolutionPageTemplate
      icon={Building2}
      hero={{
        title: "Real Estate Automation",
        description:
          "Knaptix provides automation-driven solutions for real estate developers, agencies, and property management firms. Our systems streamline sales, operations, customer engagement, and compliance.",
      }}
      overview="From automated lead management to virtual tours and AI content generation, we deliver real estate platforms that reduce manual workloads and increase sales velocity through technology-driven automation."
      capabilities={[
        "Automated lead management",
        "Property listing engines",
        "CRM for sales teams",
        "Virtual tours and AI content generation",
        "Booking and payment systems",
        "Broker network management",
      ]}
      features={[
        "Unit inventory management",
        "Automated follow-ups and reminders",
        "Document generation and digital KYC",
        "Customer portal and payment tracking",
        "Campaign analytics dashboard",
        "WhatsApp automation integration",
      ]}
      technologies={[
        "React",
        "Node.js",
        "Cloud Deployments",
        "GIS APIs",
        "CRM automation engines",
        "AI content systems",
      ]}
      whyChoose="We deliver real estate platforms that reduce manual workloads and increase sales velocity through technology-driven automation and intelligent lead scoring."
      cta={{
        title: "Digitize your real estate operations with an end-to-end automation platform.",
        buttonText: "Get Started",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Can Knaptix build a CRM only for real estate teams?",
          answer: "Yes, we create custom CRMs tailored to your sales processes.",
        },
        {
          question: "Do you provide integrations with real estate APIs?",
          answer: "Yes, property listing APIs, mapping APIs, and documentation services are supported.",
        },
        {
          question: "Can site visits and lead follow-ups be automated?",
          answer: "Yes, with reminders, WhatsApp automation, and lead scoring.",
        },
        {
          question: "Do you build virtual tour systems?",
          answer: "We integrate 3D tours, AR/VR experiences, and AI-generated property visuals.",
        },
        {
          question: "Can the system manage broker networks?",
          answer: "Yes, with multi-level broker dashboards and commission tracking.",
        },
      ]}
    />
  )
}
