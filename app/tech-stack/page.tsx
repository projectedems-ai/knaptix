import type { Metadata } from "next"
import { TechStackHero } from "@/components/tech-stack/tech-stack-hero"
import { FrontendSection } from "@/components/tech-stack/frontend-section"
import { BackendSection } from "@/components/tech-stack/backend-section"
import { AISection } from "@/components/tech-stack/ai-section"
import { DatabaseSection } from "@/components/tech-stack/database-section"
import { CloudSection } from "@/components/tech-stack/cloud-section"
import { BlockchainSection } from "@/components/tech-stack/blockchain-section"
import { OtherTechSection } from "@/components/tech-stack/other-tech-section"
import { WhyTechMattersSection } from "@/components/tech-stack/why-tech-matters-section"

export const metadata: Metadata = {
  title: "Tech Stack | Knaptix Ventures",
  description: "Explore the industry-leading technologies we work with at Knaptix Ventures.",
}

export default function TechStackPage() {
  return (
    <>
      <TechStackHero />
      <FrontendSection />
      <BackendSection />
      <AISection />
      <DatabaseSection />
      <CloudSection />
      <BlockchainSection />
      <OtherTechSection />
      <WhyTechMattersSection />
    </>
  )
}
