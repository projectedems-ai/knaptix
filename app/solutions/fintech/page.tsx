import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { Landmark } from "lucide-react"

export const metadata = {
  title: "Fintech Systems | Knaptix Ventures",
  description:
    "Secure, compliant, and high-performance fintech systems for banking, lending, wealth management, and financial automation.",
}

export default function FintechPage() {
  return (
    <SolutionPageTemplate
      icon={Landmark}
      hero={{
        title: "Fintech Systems",
        description:
          "Knaptix develops secure, compliant, and high-performance fintech systems for banking, lending, wealth management, and financial automation.",
      }}
      overview="Our fintech architecture is built on scalability, compliance, automation, and secure transaction handling. From digital payment solutions to AI-powered fraud detection, we deliver enterprise-grade financial technology."
      capabilities={[
        "Digital payment solutions",
        "Lending and credit scoring platforms",
        "Investment and trading dashboards",
        "Fraud detection systems",
        "Automated KYC and onboarding",
        "Wealth management tools",
      ]}
      features={[
        "Real-time transaction processing",
        "Multi-layer security and encryption",
        "Portfolio and risk analytics",
        "Automated settlements and reconciliation",
        "API-driven architecture",
        "Compliance frameworks (RBI, global standards)",
      ]}
      technologies={[
        "Python",
        "Node.js",
        "Blockchain integrations",
        "Secure cloud",
        "Encryption frameworks",
        "AI risk engines",
      ]}
      whyChoose="Our fintech architecture is built on scalability, compliance, automation, and secure transaction handling with industry-standard security frameworks."
      cta={{
        title: "Build a compliant and secure fintech platform with Knaptix.",
        buttonText: "Get Started",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Do you integrate banking APIs?",
          answer: "Yes, depending on licensing and API availability.",
        },
        {
          question: "Can you integrate credit scoring engines?",
          answer: "Yes, using traditional, alternative, or AI-based scoring models.",
        },
        {
          question: "Are your fintech solutions compliant with RBI and global standards?",
          answer: "We follow industry-standard compliance frameworks.",
        },
        {
          question: "Do you build B2B payment automation systems?",
          answer: "Yes, for invoicing, settlements, and multi-party payment flows.",
        },
        {
          question: "Can wealth management dashboards be customized?",
          answer: "Yes, including analytics, portfolio tracking, and advisory tools.",
        },
      ]}
    />
  )
}
