import { CalculatorTabs } from "@/components/calculator-tabs"
import { Calculator } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Calculator className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">VitaCalc</h1>
              <p className="text-sm text-muted-foreground">{"Vos calculateurs santé"}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl">
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Calculateurs</h2>
            </div>
            <CalculatorTabs />
          </section>
        </div>
      </main>

      <footer className="mt-16 border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>{"VitaCalc - Calculez votre IMC et vos besoins caloriques"}</p>
        </div>
      </footer>
    </div>
  )
}
