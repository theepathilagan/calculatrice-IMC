"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function CalorieCalculator() {
  const [age, setAge] = useState("")
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [gender, setGender] = useState("male")
  const [activity, setActivity] = useState("sedentary")
  const [calories, setCalories] = useState<number | null>(null)

  const calculateCalories = () => {
    const w = Number.parseFloat(weight)
    const h = Number.parseFloat(height)
    const a = Number.parseFloat(age)

    if (w > 0 && h > 0 && a > 0) {
      let bmr
      if (gender === "male") {
        bmr = 10 * w + 6.25 * h - 5 * a + 5
      } else {
        bmr = 10 * w + 6.25 * h - 5 * a - 161
      }

      const activityMultipliers: { [key: string]: number } = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        veryActive: 1.9,
      }

      const result = bmr * activityMultipliers[activity]
      setCalories(result)
    }
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="age">Âge</Label>
            <Input id="age" type="number" placeholder="30" value={age} onChange={(e) => setAge(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gender">Sexe</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger id="gender">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Homme</SelectItem>
                <SelectItem value="female">Femme</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="cal-weight">Poids (kg)</Label>
            <Input
              id="cal-weight"
              type="number"
              placeholder="70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cal-height">Taille (cm)</Label>
            <Input
              id="cal-height"
              type="number"
              placeholder="175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="activity">Niveau d&apos;activité</Label>
          <Select value={activity} onValueChange={setActivity}>
            <SelectTrigger id="activity">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sedentary">Sédentaire</SelectItem>
              <SelectItem value="light">Légèrement actif</SelectItem>
              <SelectItem value="moderate">Modérément actif</SelectItem>
              <SelectItem value="active">Très actif</SelectItem>
              <SelectItem value="veryActive">Extrêmement actif</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={calculateCalories} className="w-full">
          Calculer les calories
        </Button>

        {calories !== null && (
          <div className="rounded-lg bg-secondary p-6 text-center">
            <p className="text-sm font-medium text-muted-foreground">Besoins caloriques journaliers</p>
            <p className="mt-2 text-4xl font-bold text-primary">{Math.round(calories)}</p>
            <p className="mt-1 text-lg font-semibold text-foreground">kcal/jour</p>
            <div className="mt-4 grid gap-2 text-sm">
              <div className="flex justify-between rounded-lg bg-card p-3">
                <span className="text-muted-foreground">Perte de poids</span>
                <span className="font-semibold text-foreground">{Math.round(calories * 0.8)} kcal</span>
              </div>
              <div className="flex justify-between rounded-lg bg-card p-3">
                <span className="text-muted-foreground">Maintien</span>
                <span className="font-semibold text-foreground">{Math.round(calories)} kcal</span>
              </div>
              <div className="flex justify-between rounded-lg bg-card p-3">
                <span className="text-muted-foreground">Prise de masse</span>
                <span className="font-semibold text-foreground">{Math.round(calories * 1.15)} kcal</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
