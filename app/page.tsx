import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { MissionVisionSection } from "@/components/home/mission-vision-section"
import { ServicesSection } from "@/components/home/services-section"
import { IndustriesSection } from "@/components/home/industries-section"
import { WhyChooseSection } from "@/components/home/why-choose-section"
import { ProcessSection } from "@/components/home/process-section"
import { TechExpertiseSection } from "@/components/home/tech-expertise-section"
import { PromiseSection } from "@/components/home/promise-section"
import { ContactSection } from "@/components/home/contact-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MissionVisionSection />
      <ServicesSection />
      <IndustriesSection />
      <WhyChooseSection />
      <ProcessSection />
      <TechExpertiseSection />
      <PromiseSection />
      <ContactSection />
    </>
  )
}
