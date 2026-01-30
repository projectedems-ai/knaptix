import { SubsidiaryPageTemplate } from "@/components/ui/subsidiary-page-template"
import { Video } from "lucide-react"

export const metadata = {
  title: "Imbalanced - Video Production Studio | Knaptix Ventures",
  description:
    "Full-scale video production studio delivering high-impact visual content for brands, startups, and enterprises. Cinematic videos, brand films, and marketing ads.",
}

export default function ImbalancedPage() {
  return (
    <SubsidiaryPageTemplate
      icon={Video}
      hero={{
        title: "Imbalanced",
        tagline: "A Creative Video Production Studio",
        description:
          "Imbalanced is a full-scale video production studio delivering high-impact visual content for brands, startups, and enterprises. From conceptualization to post-production, our team specializes in crafting cinematic videos, brand films, marketing ads, and corporate stories that engage, influence, and convert.",
      }}
      about="Imbalanced operates under Knaptix Ventures, bringing together creative directors, filmmakers, editors, and storytellers who transform ideas into powerful visual experiences. We focus on end-to-end video production with a strong emphasis on brand identity, narrative clarity, and audience engagement."
      services={[
        "Brand Films & Corporate Videos",
        "Advertising & Commercial Shoots",
        "Social Media Video Content",
        "Motion Graphics & 2D/3D Animation",
        "Product Videos",
        "Interview Videos & Testimonials",
        "Event Coverage & Promotional Films",
      ]}
      whyChoose={[
        "High-quality production standards",
        "Experienced creative and technical team",
        "Fast turnaround",
        "Scalable solutions for startups & enterprises",
      ]}
      website="https://imbalanced.in"
    />
  )
}
