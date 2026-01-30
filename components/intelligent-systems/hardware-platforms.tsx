const platforms = [
  { name: "Raspberry Pi", category: "Single-board Computer" },
  { name: "Arduino", category: "Microcontroller" },
  { name: "ESP32 / ESP8266", category: "Wi-Fi Microcontroller" },
  { name: "STM32", category: "ARM Microcontroller" },
  { name: "Nvidia Jetson", category: "AI Robotics" },
  { name: "PIC Microcontrollers", category: "Embedded Systems" },
  { name: "BeagleBone", category: "Single-board Computer" },
]

export function HardwarePlatformsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-accent">Hardware</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            Hardware Platforms & Microcontrollers
          </h2>
          <p className="mt-4 text-muted-foreground">
            Our robotics & IoT development works on industry-standard platforms.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform) => (
            <div key={platform.name} className="rounded-xl border border-border bg-card p-5 text-center shadow-sm">
              <h3 className="font-semibold text-foreground">{platform.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{platform.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
