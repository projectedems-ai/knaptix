"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Code,
  Brain,
  Smartphone,
  Cable as Cube,
  Cpu,
  Cloud,
  Palette,
  Zap,
  GraduationCap,
  ShoppingCart,
  Building2,
  Heart,
  Landmark,
  Factory,
  Truck,
  Shield,
  Video,
  Bot,
  Megaphone,
  Users,
  Briefcase,
  FolderOpen,
  Handshake,
  FileText,
  BookOpen,
  Newspaper,
} from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    name: "Software Development",
    href: "/services/software-development",
    icon: Code,
    description: "Custom software & enterprise apps",
  },
  {
    name: "AI & Machine Learning",
    href: "/services/ai-machine-learning",
    icon: Brain,
    description: "Intelligent automation & AI systems",
  },
  {
    name: "Web & Mobile App Development",
    href: "/services/web-mobile-development",
    icon: Smartphone,
    description: "Cross-platform applications",
  },
  {
    name: "Blockchain Solutions",
    href: "/services/blockchain",
    icon: Cube,
    description: "Web3 & tokenization platforms",
  },
  {
    name: "IoT & Robotics Engineering",
    href: "/services/iot-robotics",
    icon: Cpu,
    description: "Smart devices & automation",
  },
  { name: "Cloud & DevOps", href: "/services/cloud-devops", icon: Cloud, description: "Infrastructure & CI/CD" },
  { name: "UI/UX Design", href: "/services/ui-ux-design", icon: Palette, description: "User experience & interfaces" },
  {
    name: "Enterprise Automation",
    href: "/services/enterprise-automation",
    icon: Zap,
    description: "Workflow & process automation",
  },
]

const solutions = [
  {
    name: "EdTech Ecosystems",
    href: "/solutions/edtech",
    icon: GraduationCap,
    description: "Learning & education platforms",
  },
  {
    name: "E-commerce Platforms",
    href: "/solutions/ecommerce",
    icon: ShoppingCart,
    description: "Online stores & marketplaces",
  },
  {
    name: "Real Estate Automation",
    href: "/solutions/real-estate",
    icon: Building2,
    description: "Property & sales management",
  },
  {
    name: "Healthcare Applications",
    href: "/solutions/healthcare",
    icon: Heart,
    description: "Medical & health systems",
  },
  {
    name: "Fintech Systems",
    href: "/solutions/fintech",
    icon: Landmark,
    description: "Financial technology solutions",
  },
  {
    name: "Manufacturing Automation",
    href: "/solutions/manufacturing",
    icon: Factory,
    description: "Industry 4.0 & IoT",
  },
  {
    name: "Logistics & Supply Chain",
    href: "/solutions/logistics",
    icon: Truck,
    description: "Fleet & warehouse management",
  },
  {
    name: "Public Sector Tech",
    href: "/solutions/public-sector",
    icon: Shield,
    description: "Government & civic solutions",
  },
]

const subsidiaries = [
  { name: "Imbalanced", href: "/subsidiaries/imbalanced", icon: Video, description: "Video Production Studio" },
  { name: "Algorithm", href: "/subsidiaries/algorithm", icon: Bot, description: "Robotics & IoT Company" },
  {
    name: "One Dot Marketing",
    href: "/subsidiaries/one-dot-marketing",
    icon: Megaphone,
    description: "Branding & Digital Marketing",
  },
]

const company = [
  { name: "About Us", href: "/company/about", icon: Users, description: "Our story & mission" },
  { name: "Leadership", href: "/company/leadership", icon: Briefcase, description: "Meet the team" },
  { name: "Careers", href: "/company/careers", icon: FolderOpen, description: "Join our team" },
  { name: "Case Studies", href: "/company/case-studies", icon: FileText, description: "Success stories" },
  { name: "Partners", href: "/company/partners", icon: Handshake, description: "Our ecosystem" },
]

const resources = [
  { name: "Blogs", href: "/resources/blogs", icon: BookOpen, description: "Insights & articles" },
  { name: "Documentation", href: "/resources/documentation", icon: FileText, description: "Technical guides" },
  { name: "Whitepapers", href: "/resources/whitepapers", icon: FileText, description: "Research & reports" },
  { name: "Media & Press", href: "/resources/media", icon: Newspaper, description: "News & coverage" },
]

type DropdownKey = "services" | "solutions" | "subsidiaries" | "company" | "resources" | null

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null)
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState<DropdownKey>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleMouseEnter = (dropdown: DropdownKey) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setActiveDropdown(dropdown)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 150)
  }

  const toggleMobileDropdown = (dropdown: DropdownKey) => {
    setMobileActiveDropdown(mobileActiveDropdown === dropdown ? null : dropdown)
  }

  const renderDropdownContent = (items: typeof services, columns = 2) => (
    <div className={cn("grid gap-2 p-4", columns === 2 ? "grid-cols-2" : "grid-cols-1")}>
      {items.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className="group flex items-start gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-secondary"
          onClick={() => setActiveDropdown(null)}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
            <item.icon className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">{item.name}</span>
            <span className="text-xs text-muted-foreground">{item.description}</span>
          </div>
        </Link>
      ))}
    </div>
  )

  const renderMobileDropdown = (items: typeof services, isOpen: boolean) => (
    <div
      className={cn(
        "overflow-hidden transition-all duration-300",
        isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
      )}
    >
      <div className="space-y-1 py-2 pl-4">
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-all duration-300 hover:bg-secondary hover:text-foreground"
            onClick={() => setMobileMenuOpen(false)}
          >
            <item.icon className="h-4 w-4 text-accent" />
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  )

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-foreground transition-transform duration-300 group-hover:scale-110">
            <span className="text-xl font-bold text-background">K</span>
            <div className="absolute inset-0 bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute text-xl font-bold text-background opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              K
            </span>
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Knaptix<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-1">
          <Link
            href="/"
            className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div className="relative" onMouseEnter={() => handleMouseEnter("services")} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground">
              Services
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  activeDropdown === "services" && "rotate-180",
                )}
              />
            </button>
            <div
              className={cn(
                "absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-300",
                activeDropdown === "services"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none",
              )}
            >
              <div className="w-[520px] rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl">
                {renderDropdownContent(services)}
              </div>
            </div>
          </div>

          {/* Solutions Dropdown */}
          <div className="relative" onMouseEnter={() => handleMouseEnter("solutions")} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground">
              Solutions
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  activeDropdown === "solutions" && "rotate-180",
                )}
              />
            </button>
            <div
              className={cn(
                "absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-300",
                activeDropdown === "solutions"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none",
              )}
            >
              <div className="w-[520px] rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl">
                {renderDropdownContent(solutions)}
              </div>
            </div>
          </div>

          {/* Subsidiaries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("subsidiaries")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground">
              Subsidiaries
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  activeDropdown === "subsidiaries" && "rotate-180",
                )}
              />
            </button>
            <div
              className={cn(
                "absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-300",
                activeDropdown === "subsidiaries"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none",
              )}
            >
              <div className="w-[320px] rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl">
                {renderDropdownContent(subsidiaries, 1)}
              </div>
            </div>
          </div>

          {/* Company Dropdown */}
          <div className="relative" onMouseEnter={() => handleMouseEnter("company")} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground">
              Company
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  activeDropdown === "company" && "rotate-180",
                )}
              />
            </button>
            <div
              className={cn(
                "absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-300",
                activeDropdown === "company"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none",
              )}
            >
              <div className="w-[320px] rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl">
                {renderDropdownContent(company, 1)}
              </div>
            </div>
          </div>

          {/* Resources Dropdown */}
          <div className="relative" onMouseEnter={() => handleMouseEnter("resources")} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground">
              Resources
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  activeDropdown === "resources" && "rotate-180",
                )}
              />
            </button>
            <div
              className={cn(
                "absolute right-0 top-full pt-4 transition-all duration-300",
                activeDropdown === "resources"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none",
              )}
            >
              <div className="w-[280px] rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl">
                {renderDropdownContent(resources, 1)}
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            Contact
          </Link>
        </div>

        {/* Right Side Actions */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-4">
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            Login
          </Link>
          <Button asChild className="group gap-2 rounded-full px-6 transition-all duration-300 hover:gap-3">
            <Link href="/quote">
              Get a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-muted"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            <Menu
              className={cn(
                "absolute h-5 w-5 transition-all duration-300",
                mobileMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
              )}
            />
            <X
              className={cn(
                "absolute h-5 w-5 transition-all duration-300",
                mobileMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
              )}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-500 ease-out",
          mobileMenuOpen ? "max-h-[90vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="space-y-1 px-4 pb-6 pt-2 bg-background/95 backdrop-blur-xl border-b border-border overflow-y-auto max-h-[80vh]">
          <Link
            href="/"
            className="block rounded-lg px-4 py-3 text-base font-medium text-foreground"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>

          {/* Services Mobile */}
          <div>
            <button
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground"
              onClick={() => toggleMobileDropdown("services")}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-5 w-5 transition-transform duration-300",
                  mobileActiveDropdown === "services" && "rotate-180",
                )}
              />
            </button>
            {renderMobileDropdown(services, mobileActiveDropdown === "services")}
          </div>

          {/* Solutions Mobile */}
          <div>
            <button
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground"
              onClick={() => toggleMobileDropdown("solutions")}
            >
              Solutions
              <ChevronDown
                className={cn(
                  "h-5 w-5 transition-transform duration-300",
                  mobileActiveDropdown === "solutions" && "rotate-180",
                )}
              />
            </button>
            {renderMobileDropdown(solutions, mobileActiveDropdown === "solutions")}
          </div>

          {/* Subsidiaries Mobile */}
          <div>
            <button
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground"
              onClick={() => toggleMobileDropdown("subsidiaries")}
            >
              Subsidiaries
              <ChevronDown
                className={cn(
                  "h-5 w-5 transition-transform duration-300",
                  mobileActiveDropdown === "subsidiaries" && "rotate-180",
                )}
              />
            </button>
            {renderMobileDropdown(subsidiaries, mobileActiveDropdown === "subsidiaries")}
          </div>

          {/* Company Mobile */}
          <div>
            <button
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground"
              onClick={() => toggleMobileDropdown("company")}
            >
              Company
              <ChevronDown
                className={cn(
                  "h-5 w-5 transition-transform duration-300",
                  mobileActiveDropdown === "company" && "rotate-180",
                )}
              />
            </button>
            {renderMobileDropdown(company, mobileActiveDropdown === "company")}
          </div>

          {/* Resources Mobile */}
          <div>
            <button
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground"
              onClick={() => toggleMobileDropdown("resources")}
            >
              Resources
              <ChevronDown
                className={cn(
                  "h-5 w-5 transition-transform duration-300",
                  mobileActiveDropdown === "resources" && "rotate-180",
                )}
              />
            </button>
            {renderMobileDropdown(resources, mobileActiveDropdown === "resources")}
          </div>

          <Link
            href="/contact"
            className="block rounded-lg px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>

          <div className="flex flex-col gap-3 pt-4 border-t border-border mt-4">
            <Link
              href="/login"
              className="block rounded-lg px-4 py-3 text-center text-base font-medium text-muted-foreground hover:text-foreground border border-border"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Link>
            <Button asChild className="w-full rounded-full">
              <Link href="/quote" onClick={() => setMobileMenuOpen(false)}>
                Get a Quote
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
