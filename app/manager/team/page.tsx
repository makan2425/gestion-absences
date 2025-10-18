"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar } from "@/components/ui/calendar"
import { useAuth } from "@/lib/auth-context"
import { mockTeamMembers, mockLeaveRequests } from "@/lib/mock-data"
import { Users, CalendarIcon, TrendingUp } from "lucide-react"
import { useState } from "react"

export default function TeamPage() {
  const { user } = useAuth()
  const [date, setDate] = useState<Date | undefined>(new Date())

  if (!user || user.role !== "manager") {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Accès non autorisé</p>
        </div>
      </DashboardLayout>
    )
  }

  const teamStats = {
    totalMembers: mockTeamMembers.length,
    available: mockTeamMembers.filter((m) => m.status === "available").length,
    onLeave: mockTeamMembers.filter((m) => m.status === "on_leave").length,
    pending: mockTeamMembers.filter((m) => m.status === "pending").length,
  }

  const availabilityRate = ((teamStats.available / teamStats.totalMembers) * 100).toFixed(0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">Disponible</Badge>
      case "on_leave":
        return <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400">En congé</Badge>
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">En attente</Badge>
      default:
        return null
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mon équipe</h1>
          <p className="text-muted-foreground">Vue d'ensemble de votre équipe</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total membres</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.totalMembers}</div>
              <p className="text-xs text-muted-foreground">dans votre équipe</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Disponibles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{teamStats.available}</div>
              <p className="text-xs text-muted-foreground">au bureau</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En congé</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{teamStats.onLeave}</div>
              <p className="text-xs text-muted-foreground">absents</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux de disponibilité</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{availabilityRate}%</div>
              <p className="text-xs text-muted-foreground">actuellement</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Team Members List */}
          <Card>
            <CardHeader>
              <CardTitle>Membres de l'équipe</CardTitle>
              <CardDescription>Liste complète de votre équipe</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTeamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                    {getStatusBadge(member.status)}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Calendrier d'équipe</CardTitle>
              <CardDescription>Visualisez les absences de l'équipe</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Absences */}
        <Card>
          <CardHeader>
            <CardTitle>Absences à venir</CardTitle>
            <CardDescription>Prochaines absences planifiées dans votre équipe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockLeaveRequests
                .filter((req) => req.status === "approved" && new Date(req.startDate) > new Date())
                .map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {request.employeeName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{request.employeeName}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CalendarIcon className="h-3 w-3" />
                          <span>
                            {new Date(request.startDate).toLocaleDateString("fr-FR")} -{" "}
                            {new Date(request.endDate).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400">
                      {request.duration} jour(s)
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
