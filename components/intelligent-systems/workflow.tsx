const workflowSteps = [
  { number: "01", title: "Concept & Feasibility Study" },
  { number: "02", title: "Hardware Design & Prototyping" },
  { number: "03", title: "Firmware & Embedded Software" },
  { number: "04", title: "Mechanical Design & Fabrication" },
  { number: "05", title: "AI Model Training & Integration" },
  { number: "06", title: "Cloud & Mobile App Development" },
  { number: "07", title: "Testing, Calibration & Optimization" },
  { number: "08", title: "Production-Ready Manufacturing Support" },
]

export function WorkflowSection() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Process</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            End-to-End Robotics & IoT Development Workflow
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step) => (
            <div key={step.number} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <span className="text-2xl font-bold text-primary/30">{step.number}</span>
              <h3 className="mt-3 font-semibold text-foreground">{step.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
