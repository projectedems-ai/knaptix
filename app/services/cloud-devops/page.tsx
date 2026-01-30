import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Cloud } from "lucide-react"

export const metadata = {
  title: "Cloud & DevOps | Knaptix Ventures",
  description:
    "Accelerate deployment, reduce downtime & scale with confidence. Cloud migration, CI/CD, Kubernetes, and infrastructure automation.",
}

export default function CloudDevOpsPage() {
  return (
    <ServicePageTemplate
      icon={Cloud}
      hero={{
        title: "Accelerate Deployment, Reduce Downtime & Scale with Confidence",
        description:
          "Optimize your infrastructure with cloud-native solutions, automated pipelines, and enterprise-grade reliability.",
        primaryCta: "Optimize Cloud Infrastructure",
        primaryCtaHref: "/quote",
        secondaryCta: "Talk to DevOps Engineer",
        secondaryCtaHref: "/contact",
      }}
      offerings={{
        title: "Services",
        items: [
          "Cloud Migration (AWS, GCP, Azure)",
          "CI/CD Pipeline Automation",
          "Infrastructure as Code (Terraform, Ansible)",
          "Docker & Kubernetes Orchestration",
          "Cloud Monitoring, Logging & Cost Optimization",
          "Disaster Recovery Planning",
        ],
      }}
      features={[
        "99.9% uptime architecture",
        "Automated testing & deployments",
        "Secure cloud configuration & IAM",
        "Multi-region deployments",
        "Disaster recovery planning",
        "Cost optimization strategies",
      ]}
      process={{
        title: "Our Process",
        steps: [
          "Infrastructure Assessment",
          "Architecture Design",
          "Migration & Setup",
          "CI/CD Implementation",
          "Security Hardening",
          "Monitoring & Optimization",
        ],
      }}
      whyChoose={[
        "Expertise in DevOps, SRE & Cloud Architecture",
        "Proven cost optimization strategies",
        "Enterprise-grade cloud security",
        "24/7 monitoring capabilities",
      ]}
      faqs={[
        {
          question: "Can you migrate my legacy system to the cloud?",
          answer: "Yes - with zero-downtime or minimal downtime strategies.",
        },
        {
          question: "Do you support Kubernetes deployments?",
          answer: "Yes - from setup to autoscaling and security hardening.",
        },
        {
          question: "Can you reduce my cloud bill?",
          answer: "Yes - we optimize compute, storage, and network usage.",
        },
        {
          question: "Do you provide DevOps automation for large teams?",
          answer: "Yes - including CI/CD, versioning, and development workflows.",
        },
        {
          question: "Which cloud providers do you support?",
          answer: "AWS, Google Cloud, Azure, DigitalOcean, and custom private clouds.",
        },
      ]}
      finalCta={{
        title: "Achieve unmatched speed, security, and reliability.",
        buttonText: "Get Your Cloud Strategy",
        buttonHref: "/quote",
      }}
    />
  )
}
