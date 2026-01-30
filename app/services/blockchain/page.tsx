import { ServicePageTemplate } from "@/components/ui/service-page-template"
import { Cable as Cube } from "lucide-react"

export const metadata = {
  title: "Blockchain Solutions | Knaptix Ventures",
  description:
    "Secure, transparent & future-ready blockchain development. Smart contracts, tokenization, DEXs, and Web3 solutions.",
}

export default function BlockchainPage() {
  return (
    <ServicePageTemplate
      icon={Cube}
      hero={{
        title: "Secure, Transparent & Future-Ready Blockchain Development",
        description:
          "Build decentralized applications, smart contracts, and tokenization platforms with enterprise-grade security and compliance.",
        primaryCta: "Build Your Blockchain Product",
        primaryCtaHref: "/quote",
        secondaryCta: "Speak with a Blockchain Architect",
        secondaryCtaHref: "/contact",
      }}
      offerings={{
        title: "Services",
        items: [
          "Smart Contract Development (Ethereum, Polygon, Solana, BNB)",
          "RWA Tokenization Platforms (Gold, Real Estate, Assets)",
          "DEXs, Wallets, NFT Marketplaces",
          "Multichain Deployment & Interoperability Bridges",
          "Audit-ready blockchain architecture",
          "Token Launch & ICO/IDO Support",
        ],
      }}
      features={[
        "Secure, gas-optimized smart contracts",
        "On-chain/off-chain automation",
        "Multi-wallet integration",
        "Enterprise-grade dashboards",
        "Compliance-ready frameworks (KYC/AML)",
        "Token economics design",
      ]}
      process={{
        title: "Our Process",
        steps: [
          "Requirements & Tokenomics Design",
          "Smart Contract Architecture",
          "Development & Testing",
          "Security Audit",
          "Deployment & Integration",
          "Monitoring & Maintenance",
        ],
      }}
      whyChoose={[
        "Expertise in Solidity, Rust, Move & Web3",
        "Proven RWA tokenization architecture",
        "Scalable multichain deployments",
        "Enterprise-level documentation & audits",
      ]}
      faqs={[
        {
          question: "Can you help with token launch and smart contract audit?",
          answer: "Yes - we deliver audit-ready contracts and support external audits.",
        },
        {
          question: "Do you offer custom blockchain development?",
          answer: "Yes, including private chains, staking systems, and token economies.",
        },
        {
          question: "Can you integrate Web3 into my website or app?",
          answer: "Yes - wallets, transactions, smart contract interactions and more.",
        },
        {
          question: "How long does a blockchain project take?",
          answer: "Simple contracts: 1 week. Full platforms: 4-10 weeks.",
        },
        {
          question: "Do you build complete tokenization ecosystems?",
          answer: "Yes - including KYC, compliance, governance, treasury dashboards, and reserves.",
        },
      ]}
      finalCta={{
        title: "Launch secure blockchain products with enterprise precision.",
        buttonText: "Start Your Blockchain Build",
        buttonHref: "/quote",
      }}
    />
  )
}
