const communicationTech = [
  "Wi-Fi",
  "Bluetooth Low Energy (BLE)",
  "LoRaWAN",
  "NB-IoT",
  "Zigbee",
  "4G/5G Modules",
  "RFID & NFC",
]

export function CommunicationTechSection() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Connectivity</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Communication Technologies</h2>
          <p className="mt-4 text-muted-foreground">
            We use the latest communication standards to ensure secure and stable device connectivity.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {communicationTech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-card px-5 py-2.5 font-medium text-foreground shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
