import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Code } from "lucide-react"

export const metadata = {
  title: "Software Development | Knaptix Ventures",
  description:
    "Build scalable, secure & high-performance software for your business. Custom software solutions engineered for speed, reliability, and long-term growth.",
}

export default function SoftwareDevelopmentPage() {
  return (
    <ServicePageTemplate
      icon={Code}
      hero={{
        title: "Build Scalable, Secure & High-Performance Software for Your Business",
        description:
          "We design and develop custom software solutions engineered for speed, reliability, and long-term growth.",
        primaryCta: "Start Your Software Project",
        primaryCtaHref: "/quote",
        secondaryCta: "Book a Free Consultation",
        secondaryCtaHref: "/contact",
      }}
      offerings={{
        title: "What We Offer",
        items: [
          "Custom Software Development",
          "Enterprise Application Development",
          "API Development & Integrations",
          "MVP Development",
          "Legacy System Modernization",
          "Software Maintenance & Support",
        ],
      }}
      features={[
        "Scalable architecture",
        "Secure coding standards",
        "Cloud-ready deployments",
        "Real-time analytics",
        "Automated workflows",
        "Modular structure",
      ]}
      process={{
        title: "Our Process",
        steps: [
          "Discovery & Planning",
          "UI/UX & System Architecture",
          "Agile Development",
          "Testing",
          "Deployment",
          "Maintenance",
        ],
      }}
      whyChoose={[
        "Experience across multiple industries",
        "On-time agile delivery",
        "Transparent communication",
        "End-to-end development",
      ]}
      faqs={[
        {
          question: "Can you integrate our existing systems?",
          answer: "Yes, we integrate with ERPs, CRMs, and third-party APIs seamlessly.",
        },
        {
          question: "Do you offer maintenance?",
          answer: "Yes, both monthly and annual maintenance plans are available.",
        },
        {
          question: "What technologies do you use?",
          answer:
            "We use modern tech stacks including React, Next.js, Node.js, Python, and cloud platforms like AWS, GCP, and Azure.",
        },
      ]}
      finalCta={{
        title: "Build a powerful software solution that grows with your business.",
        buttonText: "Get a Quote Today",
        buttonHref: "/quote",
      }}
    />
  )
}
