import { SolutionPageTemplate } from "@/components/ui/solution-page-template"
import { GraduationCap } from "lucide-react"

export const metadata = {
  title: "EdTech Ecosystems | Knaptix Ventures",
  description:
    "Full-scale EdTech ecosystems that modernize learning, assessment, faculty operations, and institutional management.",
}

export default function EdTechPage() {
  return (
    <SolutionPageTemplate
      icon={GraduationCap}
      hero={{
        title: "EdTech Ecosystems",
        description:
          "Knaptix builds full-scale EdTech ecosystems that modernize learning, assessment, faculty operations, and institutional management. Our solutions integrate AI, automation, analytics, and secure digital infrastructure to improve academic outcomes and operational efficiency.",
      }}
      overview="From AI-driven learning platforms and virtual classrooms to comprehensive student lifecycle management systems, we deliver scalable and compliant EdTech solutions for startups, institutions, and enterprise-level platforms."
      capabilities={[
        "AI-driven learning platforms",
        "Virtual classrooms and exam proctoring",
        "Custom LMS and content automation",
        "Student lifecycle management",
        "Performance analytics and dashboards",
        "Faculty management systems",
      ]}
      features={[
        "Personalized learning paths",
        "Adaptive assessments using AI",
        "Automated attendance, grading, and reporting",
        "Secure content delivery and IP protection",
        "ERP integration for institutions",
        "Mobile-first learning experiences",
      ]}
      technologies={[
        "React",
        "Next.js",
        "Python",
        "Node.js",
        "MySQL",
        "MongoDB",
        "TensorFlow",
        "Cloud Deployments",
        "Proprietary Databases",
      ]}
      whyChoose="Knaptix combines educational expertise with advanced AI engineering, providing scalable and compliant EdTech solutions for startups, institutions, and enterprise-level platforms."
      cta={{
        title: "Transform your education platform with AI-driven innovation.",
        buttonText: "Connect with Knaptix",
        buttonHref: "/contact",
      }}
      faqs={[
        {
          question: "Can Knaptix develop a complete LMS from scratch?",
          answer:
            "Yes, we build fully customized LMS platforms, including content delivery, assessments, faculty modules, and analytics.",
        },
        {
          question: "Do you provide integration with existing ERP systems?",
          answer:
            "Yes, our EdTech solutions integrate with ERPs, CRM systems, and third-party tools through secure APIs.",
        },
        {
          question: "Is online exam proctoring supported?",
          answer:
            "We offer advanced AI-proctored exam systems with facial recognition, activity tracking, and cheating detection.",
        },
        {
          question: "Can institutions host the solution on their own servers?",
          answer: "Yes, we support cloud, hybrid, and on-premise deployment models.",
        },
        {
          question: "Do you also build mobile apps for EdTech platforms?",
          answer: "Yes, we create Android, iOS, and cross-platform applications.",
        },
      ]}
    />
  )
}
