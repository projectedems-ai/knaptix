import type { Metadata } from "next"
import { IntelligentSystemsHero } from "@/components/intelligent-systems/hero"
import { RoboticsExpertiseSection } from "@/components/intelligent-systems/robotics-expertise"
import { IoTDevelopmentSection } from "@/components/intelligent-systems/iot-development"
import { AIIntegrationSection } from "@/components/intelligent-systems/ai-integration"
import { CommunicationTechSection } from "@/components/intelligent-systems/communication-tech"
import { HardwarePlatformsSection } from "@/components/intelligent-systems/hardware-platforms"
import { WorkflowSection } from "@/components/intelligent-systems/workflow"
import { UseCasesSection } from "@/components/intelligent-systems/use-cases"
import { WhyChooseRoboticsSection } from "@/components/intelligent-systems/why-choose"
import { RoboticsCtaSection } from "@/components/intelligent-systems/cta"

export const metadata: Metadata = {
  title: "Intelligent Systems | Robotics & IoT Development | Knaptix Ventures",
  description:
    "Building intelligent hardware systems for the future. Robotics, IoT, embedded systems, and AI-powered autonomous solutions.",
}

export default function IntelligentSystemsPage() {
  return (
    <>
      <IntelligentSystemsHero />
      <RoboticsExpertiseSection />
      <IoTDevelopmentSection />
      <AIIntegrationSection />
      <CommunicationTechSection />
      <HardwarePlatformsSection />
      <WorkflowSection />
      <UseCasesSection />
      <WhyChooseRoboticsSection />
      <RoboticsCtaSection />
    </>
  )
}
