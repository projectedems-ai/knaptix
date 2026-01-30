import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Zap } from "lucide-react"

export const metadata = {
  title: "Enterprise Automation | Knaptix Ventures",
  description:
    "Automate workflows, reduce costs & scale operations. RPA, AI-powered automation, and enterprise workflow optimization.",
}

export default function EnterpriseAutomationPage() {
  return (
    <ServicePageTemplate
      icon={Zap}
      hero={{
        title: "Automate Workflows, Reduce Costs & Scale Operations",
        description:
          "Transform your business operations with intelligent automation that eliminates manual tasks, reduces errors, and drives efficiency at scale.",
        primaryCta: "Automate Your Business",
        primaryCtaHref: "/quote",
        secondaryCta: "Talk to Automation Expert",
        secondaryCtaHref: "/contact",
      }}
      offerings={{
        title: "What We Automate",
        items: [
          "Sales & CRM automation",
          "HR & employee onboarding",
          "Finance, invoicing & accounting workflows",
          "Manufacturing, robotics & shop-floor automation",
          "Logistics, dispatch & supply chain processes",
          "Customer support (ticketing, chatbots, SLA automation)",
          "Compliance, documentation & approval workflows",
        ],
      }}
      features={[
        "AI-powered workflow engines",
        "RPA bots for repetitive tasks",
        "ERP/CRM integrations (SAP, Zoho, Salesforce)",
        "Intelligent routing & automated decision-making",
        "Real-time reporting & insights dashboards",
        "Workflow orchestration with SLA-driven execution",
      ]}
      process={{
        title: "Our Automation Process",
        steps: [
          "Process Discovery & Analysis",
          "Workflow Blueprinting",
          "RPA/AI Integration",
          "Testing & Optimization",
          "Deployment & Scaling",
          "Monitoring & Continuous Improvement",
        ],
      }}
      whyChoose={[
        "Automation expertise across 15+ industries",
        "Proven ROI and measurable efficiency improvements",
        "Ability to integrate with legacy + modern systems",
        "Custom AI agents that operate autonomously",
      ]}
      faqs={[
        {
          question: "Can you automate our existing CRM or ERP?",
          answer: "Yes - we automate workflows across SAP, Salesforce, Zoho, Tally, and custom CRMs.",
        },
        {
          question: "Do you build RPA bots?",
          answer:
            "Yes - we create RPA bots for repetitive tasks like data entry, validation, reporting, and multi-step workflows.",
        },
        {
          question: "Can automation reduce operational costs?",
          answer: "Most businesses see a 30-60% reduction in manual effort and a major drop in errors and delays.",
        },
        {
          question: "How long does it take to implement automation?",
          answer: "Small workflows take 1-2 weeks. Full enterprise automation can take 4-12 weeks.",
        },
        {
          question: "Is automation secure and compliant?",
          answer:
            "Absolutely - we follow enterprise-grade encryption, role-based access, audit logs, and compliance frameworks.",
        },
      ]}
      finalCta={{
        title: "Start automating - achieve more with less.",
        buttonText: "Get Your Automation Plan",
        buttonHref: "/quote",
      }}
    />
  )
}
