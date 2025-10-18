"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { useAuth } from "@/lib/auth-context"
import { useState } from "react"
import { Clock, CalendarIcon, TrendingUp } from "lucide-react"

export default function AttendancePage() {
  const { user } = useAuth()
  const [date, setDate] = useState<Date | undefined>(new Date())

  if (!user) return null

  // Mock attendance data
  const attendanceStats = {
    presentDays: 18,
    absentDays: 2,
    lateDays: 1,
    totalWorkingDays: 21,
  }

  const attendanceRate = ((attendanceStats.presentDays / attendanceStats.totalWorkingDays) * 100).toFixed(1)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Présence</h1>
          <p className="text-muted-foreground">Suivez votre assiduité et vos horaires</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jours présents</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{attendanceStats.presentDays}</div>
              <p className="text-xs text-muted-foreground">ce mois-ci</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jours absents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{attendanceStats.absentDays}</div>
              <p className="text-xs text-muted-foreground">ce mois-ci</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Retards</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{attendanceStats.lateDays}</div>
              <p className="text-xs text-muted-foreground">ce mois-ci</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux de présence</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{attendanceRate}%</div>
              <p className="text-xs text-muted-foreground">ce mois-ci</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Calendrier</CardTitle>
              <CardDescription>Visualisez votre présence mensuelle</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Activité récente</CardTitle>
              <CardDescription>Vos derniers pointages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: "2025-01-15", status: "present", checkIn: "08:45", checkOut: "17:30" },
                  { date: "2025-01-14", status: "present", checkIn: "08:50", checkOut: "17:25" },
                  { date: "2025-01-13", status: "late", checkIn: "09:15", checkOut: "17:35" },
                  { date: "2025-01-12", status: "absent", checkIn: "-", checkOut: "-" },
                  { date: "2025-01-11", status: "present", checkIn: "08:40", checkOut: "17:20" },
                ].map((record, index) => (
                  <div key={index} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm font-medium">{new Date(record.date).toLocaleDateString("fr-FR")}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Arrivée: {record.checkIn} | Départ: {record.checkOut}
                      </p>
                    </div>
                    {record.status === "present" && (
                      <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">Présent</Badge>
                    )}
                    {record.status === "late" && (
                      <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">Retard</Badge>
                    )}
                    {record.status === "absent" && (
                      <Badge className="bg-red-500/10 text-red-700 dark:text-red-400">Absent</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
