import { SubsidiaryPageTemplate } from "@/components/ui/subsidiary-page-template"
import { Megaphone } from "lucide-react"

export const metadata = {
  title: "One Dot Marketing - Branding & Digital Marketing | Knaptix Ventures",
  description:
    "Marketing and brand development arm helping companies grow through intelligent branding, digital strategy, and performance campaigns.",
}

export default function OneDotMarketingPage() {
  return (
    <SubsidiaryPageTemplate
      icon={Megaphone}
      hero={{
        title: "One Dot Marketing",
        tagline: "Branding, Performance Marketing & Digital Strategy",
        description:
          "One Dot Marketing is the marketing and brand development arm of Knaptix Ventures. We help companies grow through intelligent branding, digital strategy, performance campaigns, and creative content that drives measurable business results.",
      }}
      about="With a team of designers, marketers, strategists, and brand consultants, One Dot Marketing works with businesses of all sizes to clarify their identity, strengthen their online presence, and accelerate growth through data-driven marketing."
      services={[
        "Branding & Identity Design",
        "Performance Marketing (Google, Meta, LinkedIn Ads)",
        "SEO & SEM",
        "Social Media Management",
        "Content Creation & Copywriting",
        "Website & Landing Page Design",
        "Marketing Automation",
      ]}
      whyChoose={[
        "Complete 360° marketing solutions",
        "Data-driven approach",
        "Strong creative direction",
        "Ideal for scaling startups & established brands",
      ]}
      website="https://onedotmarketing.in"
    />
  )
}
