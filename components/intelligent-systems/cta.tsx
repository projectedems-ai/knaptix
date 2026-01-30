import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mail, Globe } from "lucide-react"

export function RoboticsCtaSection() {
  return (
    <section className="bg-accent py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-accent-foreground sm:text-3xl">
            Ready to Build Your Robotics or IoT Product?
          </h2>
          <p className="mt-4 text-accent-foreground/80">
            Whether you're creating a next-gen consumer device or a fully autonomous enterprise robot, Knaptix Ventures
            is your end-to-end technology partner.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <div className="flex items-center gap-2 text-accent-foreground">
              <Mail className="h-5 w-5" />
              <span>official@knaptix.in</span>
            </div>
            <div className="flex items-center gap-2 text-accent-foreground">
              <Globe className="h-5 w-5" />
              <span>www.knaptix.in</span>
            </div>
          </div>

          <div className="mt-8">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/#contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
