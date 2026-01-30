import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { Shield } from "lucide-react"

export const metadata = {
  title: "Public Sector Tech | Knaptix Ventures",
  description:
    "Secure, scalable, and citizen-focused technology solutions for government bodies, public institutions, and civic services.",
}

export default function PublicSectorPage() {
  return (
    <SolutionPageTemplate
      icon={Shield}
      hero={{
        title: "Public Sector Tech",
        description:
          "Knaptix develops secure, scalable, and citizen-focused technology solutions for government bodies, public institutions, and civic services.",
      }}
      overview="We deliver robust, compliant, and accessible platforms that improve public service delivery through technology. From citizen portals to digital governance systems, we enable efficient public administration."
      capabilities={[
        "Citizen service portals",
        "Digital governance systems",
        "Public infrastructure monitoring",
        "Compliance and documentation automation",
        "Data analytics for policy initiatives",
        "Inter-department integration",
      ]}
      features={[
        "Secure user authentication",
        "Workflow automation",
        "Real-time dashboards",
        "Multi-language support",
        "Inter-department system integrations",
        "Accessibility compliance",
      ]}
      technologies={[
        "High-security cloud architectures",
        "Node.js",
        "Python",
        "AI-based automation",
        "Blockchain modules for public records",
      ]}
      whyChoose="We deliver robust, compliant, and accessible platforms that improve public service delivery through technology with enterprise-grade security."
      cta={{
        title: "Digitalize governance and public services with scalable solutions from Knaptix.",
        buttonText: "Get Started",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Do you build citizen portals?",
          answer: "Yes, including service requests, applications, payments, and document tracking.",
        },
        {
          question: "Is data stored securely?",
          answer: "We implement encryption, access controls, and compliance-driven architecture.",
        },
        {
          question: "Can systems be integrated across departments?",
          answer: "Yes, through API-based communication modules.",
        },
        {
          question: "Do you support multilingual platforms?",
          answer: "Yes, for national and regional language coverage.",
        },
        {
          question: "Are analytics dashboards included?",
          answer: "Yes, for public service performance, citizen feedback, and policy-driven insights.",
        },
      ]}
    />
  )
}
