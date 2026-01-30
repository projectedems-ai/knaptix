import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Palette } from "lucide-react"

export const metadata = {
  title: "UI/UX Design | Knaptix Ventures",
  description:
    "Design experiences that convert, engage & inspire. User research, wireframing, prototyping, and complete design systems.",
}

export default function UIUXDesignPage() {
  return (
    <ServicePageTemplate
      icon={Palette}
      hero={{
        title: "Design Experiences That Convert, Engage & Inspire",
        description:
          "Create beautiful, intuitive interfaces backed by research-driven UX strategy that delights users and drives business results.",
        primaryCta: "Start Your Design Project",
        primaryCtaHref: "/quote",
        secondaryCta: "View Portfolio",
        secondaryCtaHref: "/company/case-studies",
      }}
      offerings={{
        title: "Capabilities",
        items: [
          "Wireframing & Prototyping",
          "Mobile & Web App UI Design",
          "UX Research & User Testing",
          "Interaction & Motion Graphics",
          "Complete Design Systems & Branding",
          "Design Audits & Redesigns",
        ],
      }}
      features={[
        "Modern, clean, conversion-optimized layouts",
        "User journey mapping & flow optimization",
        "Responsive design for all devices",
        "Accessibility & usability compliance",
        "Interactive prototypes",
        "Component-based design systems",
      ]}
      process={{
        title: "Our Process",
        steps: [
          "Discovery & Research",
          "User Journey Mapping",
          "Wireframing & Prototyping",
          "Visual Design",
          "User Testing & Iteration",
          "Design System & Handoff",
        ],
      }}
      whyChoose={[
        "Strong design principles blended with business goals",
        "Research-driven approach",
        "Fast delivery with pixel-perfect output",
        "Seamless developer handoff",
      ]}
      faqs={[
        {
          question: "Do you provide UI only or full UX research as well?",
          answer: "We provide both - from user research to final interaction design.",
        },
        {
          question: "Can you redesign an existing app or website?",
          answer: "Yes - modernizing UI/UX is one of our core services.",
        },
        {
          question: "Will you provide a design system?",
          answer: "Yes - reusable components, colors, typography, and documentation.",
        },
        {
          question: "Do you work with developers during implementation?",
          answer: "Yes - we support the full handoff and implementation phase.",
        },
        {
          question: "What tools do you use?",
          answer: "Figma, Adobe Suite, Whimsical, Miro, and industry-leading prototyping tools.",
        },
      ]}
      finalCta={{
        title: "Build products people love.",
        buttonText: "Request a Design Consultation",
        buttonHref: "/quote",
      }}
    />
  )
}
