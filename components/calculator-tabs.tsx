"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BmiCalculator } from "@/components/bmi-calculator"
import { CalorieCalculator } from "@/components/calorie-calculator"

export function CalculatorTabs() {
  return (
    <Tabs defaultValue="bmi" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="bmi">IMC</TabsTrigger>
        <TabsTrigger value="calories">Calories</TabsTrigger>
      </TabsList>
      <TabsContent value="bmi" className="mt-6">
        <BmiCalculator />
      </TabsContent>
      <TabsContent value="calories" className="mt-6">
        <CalorieCalculator />
      </TabsContent>
    </Tabs>
  )
}
