import { Blocks, FileCode, Wrench } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const blockchainData = [
  {
    icon: Blocks,
    title: "Blockchains",
    items: ["Ethereum", "Polygon", "Binance Smart Chain (BSC)", "Solana", "Avalanche"],
  },
  {
    icon: FileCode,
    title: "Smart Contracts",
    items: ["Solidity", "Rust", "Vyper"],
  },
  {
    icon: Wrench,
    title: "Web3 Tools",
    items: ["Web3.js / Ethers.js", "IPFS", "The Graph"],
  },
]

export function BlockchainSection() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Decentralized</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Blockchain & Web3 Technologies</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {blockchainData.map((category) => (
            <Card key={category.title} className="border-border">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <category.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="mt-4">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center text-muted-foreground">
                      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
