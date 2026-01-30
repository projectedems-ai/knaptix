import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { ShoppingCart } from "lucide-react"

export const metadata = {
  title: "E-commerce Platforms | Knaptix Ventures",
  description:
    "Next-generation e-commerce systems designed for scale, automation, and high conversion. B2C, D2C, and enterprise commerce solutions.",
}

export default function EcommercePage() {
  return (
    <SolutionPageTemplate
      icon={ShoppingCart}
      hero={{
        title: "E-commerce Platforms",
        description:
          "Knaptix builds next-generation e-commerce systems designed for scale, automation, and high conversion. We deliver full-stack storefronts, backend ops automation, and AI-led personalization for B2C, D2C, and enterprise commerce.",
      }}
      overview="From custom storefronts to multi-vendor marketplaces, our e-commerce solutions combine commerce strategy with deep tech expertise, enabling businesses to launch faster and scale smarter."
      capabilities={[
        "Custom e-commerce development",
        "Marketplace platforms",
        "AI-powered product recommendations",
        "Inventory and order automation",
        "Multi-vendor management systems",
        "Subscription commerce",
      ]}
      features={[
        "Secure payment integration",
        "Customer segmentation and personalization",
        "Automated cart recovery flows",
        "Warehouse and supply chain modules",
        "Marketing automation and analytics",
        "Multi-currency and multi-language support",
      ]}
      technologies={[
        "Shopify",
        "WooCommerce",
        "React",
        "Node.js",
        "Python",
        "MySQL",
        "MongoDB",
        "AWS Cloud",
        "Robotics integrations",
      ]}
      whyChoose="We combine commerce strategy with deep tech expertise, enabling businesses to launch faster and scale smarter with AI-driven personalization and automation."
      cta={{
        title: "Launch a high-performance e-commerce platform with Knaptix.",
        buttonText: "Get a Customized Build",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Do you build both custom and Shopify-based stores?",
          answer: "Yes, we deliver complete solutions across custom stacks and Shopify ecosystems.",
        },
        {
          question: "Can you integrate logistics providers?",
          answer: "We support integrations with ship partners, warehouse systems, and automated inventory tools.",
        },
        {
          question: "Is multi-vendor marketplace development available?",
          answer: "Yes, Knaptix builds custom marketplaces with vendor dashboards and automated payouts.",
        },
        {
          question: "Can you automate marketing workflows?",
          answer: "Yes, including email automation, retargeting, AI recommendations, and CRM workflows.",
        },
        {
          question: "Do you support subscription-based commerce?",
          answer: "Yes, we provide recurring billing, automated renewals, and subscription analytics.",
        },
      ]}
    />
  )
}
