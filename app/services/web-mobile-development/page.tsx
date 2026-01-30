import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Smartphone } from "lucide-react"

export const metadata = {
  title: "Web & Mobile App Development | Knaptix Ventures",
  description:
    "Build beautiful, high-performance web & mobile applications. Cross-platform apps that engage users and drive business growth.",
}

export default function WebMobilePage() {
  return (
    <ServicePageTemplate
      icon={Smartphone}
      hero={{
        title: "Build Beautiful, High-Performance Web & Mobile Applications",
        description:
          "Create engaging digital experiences with cross-platform applications that scale with your business and delight your users.",
        primaryCta: "Build Your App",
        primaryCtaHref: "/quote",
        secondaryCta: "Request a Demo",
        secondaryCtaHref: "/contact",
      }}
      offerings={{
        title: "What We Build",
        items: [
          "Mobile Apps (iOS, Android, React Native)",
          "Web Applications & Dashboards",
          "Progressive Web Apps (PWAs)",
          "SaaS Platforms & Subscription Systems",
          "Booking engines & eCommerce systems",
          "Enterprise portals",
        ],
      }}
      features={[
        "User-centric, conversion-focused UI/UX",
        "High-speed optimized performance",
        "Secure authentication & authorization",
        "Integrated payment gateways",
        "Real-time dashboards & analytics",
        "Scalable backend and cloud-ready architecture",
      ]}
      process={{
        title: "Our Development Process",
        steps: [
          "Requirement Gathering & Planning",
          "UI/UX Design & Wireframing",
          "App Architecture & Backend Setup",
          "Agile Development Sprints",
          "QA Testing (Functional, Performance, Security)",
          "Deployment (App Store, Play Store, Web)",
          "Post-launch Monitoring & Optimization",
        ],
      }}
      whyChoose={[
        "Expertise in React, Next.js, React Native, Node.js",
        "Scalable cloud deployments",
        "Industry-standard coding practices",
        "Fast delivery with agile sprints",
      ]}
      faqs={[
        {
          question: "How long does it take to build an app?",
          answer: "Most applications take 6-12 weeks depending on features, integrations, and complexity.",
        },
        {
          question: "Can you maintain and update my app after launch?",
          answer: "Yes, we provide full maintenance, updates, and feature enhancements.",
        },
        {
          question: "Do you handle App Store & Play Store publishing?",
          answer: "Absolutely - we manage the complete deployment and approval process.",
        },
        {
          question: "Can my app scale to millions of users?",
          answer: "Yes, our cloud-native architecture supports high traffic and real-time operations.",
        },
        {
          question: "Can you integrate custom APIs and third-party systems?",
          answer: "Yes - payments, CRMs, AI, logistics, authentication, and more.",
        },
      ]}
      finalCta={{
        title: "Turn your idea into a powerful digital product.",
        buttonText: "Start Building Your App",
        buttonHref: "/quote",
      }}
    />
  )
}
