"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"

const data = [
  { department: "IT", approved: 45, pending: 8, rejected: 2 },
  { department: "RH", approved: 32, pending: 5, rejected: 1 },
  { department: "Finance", approved: 28, pending: 6, rejected: 3 },
  { department: "Marketing", approved: 38, pending: 7, rejected: 2 },
  { department: "Ventes", approved: 52, pending: 12, rejected: 4 },
]

export function DepartmentComparisonChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Comparaison par département</CardTitle>
        <CardDescription>Statut des demandes par département</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            approved: {
              label: "Approuvées",
              color: "hsl(var(--chart-1))",
            },
            pending: {
              label: "En attente",
              color: "hsl(var(--chart-2))",
            },
            rejected: {
              label: "Refusées",
              color: "hsl(var(--chart-3))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="department" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="approved" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="rejected" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
