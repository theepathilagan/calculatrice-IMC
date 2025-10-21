"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function BmiCalculator() {
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [bmi, setBmi] = useState<number | null>(null)

  const calculateBmi = () => {
    const w = Number.parseFloat(weight)
    const h = Number.parseFloat(height) / 100
    if (w > 0 && h > 0) {
      const result = w / (h * h)
      setBmi(result)
    }
  }

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: "Insuffisance pondérale", color: "text-blue-600" }
    if (bmi < 25) return { label: "Poids normal", color: "text-accent" }
    if (bmi < 30) return { label: "Surpoids", color: "text-yellow-600" }
    return { label: "Obésité", color: "text-destructive" }
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="weight">Poids (kg)</Label>
          <Input
            id="weight"
            type="number"
            placeholder="70"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="height">Taille (cm)</Label>
          <Input
            id="height"
            type="number"
            placeholder="175"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <Button onClick={calculateBmi} className="w-full">
          Calculer IMC
        </Button>

        {bmi !== null && (
          <div className="rounded-lg bg-secondary p-6 text-center">
            <p className="text-sm font-medium text-muted-foreground">Votre IMC</p>
            <p className="mt-2 text-4xl font-bold text-primary">{bmi.toFixed(1)}</p>
            <p className={cn("mt-2 text-lg font-semibold", getBmiCategory(bmi).color)}>{getBmiCategory(bmi).label}</p>
            <div className="mt-4 space-y-2 text-left text-sm text-muted-foreground">
              <p>{"< 18.5 : Insuffisance pondérale"}</p>
              <p>{"18.5 - 24.9 : Poids normal"}</p>
              <p>{"25 - 29.9 : Surpoids"}</p>
              <p>{"≥ 30 : Obésité"}</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
