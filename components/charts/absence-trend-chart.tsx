"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", absences: 12 },
  { month: "Fév", absences: 15 },
  { month: "Mar", absences: 18 },
  { month: "Avr", absences: 14 },
  { month: "Mai", absences: 22 },
  { month: "Jun", absences: 28 },
  { month: "Jul", absences: 35 },
  { month: "Aoû", absences: 32 },
  { month: "Sep", absences: 16 },
  { month: "Oct", absences: 14 },
  { month: "Nov", absences: 18 },
  { month: "Déc", absences: 25 },
]

export function AbsenceTrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tendance des absences</CardTitle>
        <CardDescription>Évolution mensuelle des absences sur l'année</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            absences: {
              label: "Absences",
              color: "hsl(var(--primary))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="absences"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
