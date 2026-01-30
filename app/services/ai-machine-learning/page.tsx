import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Brain } from "lucide-react"

export const metadata = {
  title: "AI & Machine Learning | Knaptix Ventures",
  description:
    "Transform your business with intelligent, autonomous AI systems. Build custom AI solutions for automation, analytics, and intelligent decision-making.",
}

export default function AIMLPage() {
  return (
    <ServicePageTemplate
      icon={Brain}
      hero={{
        title: "Transform Your Business with Intelligent, Autonomous AI Systems",
        description:
          "Build custom AI solutions that automate processes, derive insights from data, and enable intelligent decision-making at scale.",
        primaryCta: "Build Your AI Solution",
        primaryCtaHref: "/quote",
        secondaryCta: "Talk to an AI Specialist",
        secondaryCtaHref: "/contact",
      }}
      offerings={{
        title: "Solutions We Build",
        items: [
          "Predictive & Prescriptive Analytics",
          "NLP & Conversational AI",
          "Computer Vision",
          "Autonomous Process Automation",
          "Custom ML Models",
          "AI-Powered Recommendations",
        ],
      }}
      features={[
        "Cloud/on-prem deployment",
        "Real-time predictions",
        "API-first architecture",
        "Automated data pipelines",
        "Model monitoring & retraining",
        "Enterprise-grade security",
      ]}
      process={{
        title: "Our Process",
        steps: [
          "Problem Discovery",
          "Data Preparation",
          "Model Training",
          "Evaluation",
          "Deployment",
          "Continuous Learning",
        ],
      }}
      whyChoose={[
        "Deep learning & NLP expertise",
        "Custom AI models",
        "Enterprise-grade accuracy",
        "Scalable ML infrastructure",
      ]}
      faqs={[
        {
          question: "Can AI integrate with our software?",
          answer: "Yes, all modules are API compatible and can integrate with your existing systems.",
        },
        {
          question: "Do you work with unstructured data?",
          answer: "Yes, we handle text, images, audio, and video data for various AI applications.",
        },
        {
          question: "How long does model development take?",
          answer: "Simple models can be ready in 2-4 weeks, while complex solutions may take 2-3 months.",
        },
      ]}
      finalCta={{
        title: "Automate smarter. Operate faster. Innovate with AI.",
        buttonText: "Start Your AI Project",
        buttonHref: "/quote",
      }}
    />
  )
}
