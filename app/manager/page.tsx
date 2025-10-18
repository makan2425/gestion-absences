"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useAuth } from "@/lib/auth-context"
import { mockLeaveRequests, mockTeamMembers } from "@/lib/mock-data"
import { Users, Clock, CheckCircle, XCircle, Calendar } from "lucide-react"
import Link from "next/link"

export default function ManagerDashboardPage() {
  const { user } = useAuth()

  if (!user || user.role !== "manager") {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Accès non autorisé</p>
        </div>
      </DashboardLayout>
    )
  }

  // Filter requests for team members (mock: all requests except user's own)
  const teamRequests = mockLeaveRequests.filter((req) => req.employeeId !== user.id)
  const pendingRequests = teamRequests.filter((req) => req.status === "pending")
  const recentRequests = teamRequests.slice(0, 5)

  const teamStats = {
    totalMembers: mockTeamMembers.length,
    available: mockTeamMembers.filter((m) => m.status === "available").length,
    onLeave: mockTeamMembers.filter((m) => m.status === "on_leave").length,
    pending: mockTeamMembers.filter((m) => m.status === "pending").length,
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">Approuvé</Badge>
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-700 dark:text-red-400">Rejeté</Badge>
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">En attente</Badge>
      default:
        return null
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "conge":
        return "Congé"
      case "permission":
        return "Permission"
      case "maladie":
        return "Maladie"
      default:
        return type
    }
  }

  const getTeamStatusBadge = (status: string) => {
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
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tableau de bord Responsable</h1>
            <p className="text-muted-foreground">Gérez votre équipe et les demandes d'absence</p>
          </div>
          <Link href="/manager/requests">
            <Button size="lg" className="w-full md:w-auto">
              <Clock className="mr-2 h-4 w-4" />
              Demandes en attente ({pendingRequests.length})
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Membres de l'équipe</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.totalMembers}</div>
              <p className="text-xs text-muted-foreground">membres actifs</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Disponibles</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{teamStats.available}</div>
              <p className="text-xs text-muted-foreground">au bureau</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En congé</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{teamStats.onLeave}</div>
              <p className="text-xs text-muted-foreground">absents</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingRequests.length}</div>
              <p className="text-xs text-muted-foreground">demandes à traiter</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Team Members */}
          <Card>
            <CardHeader>
              <CardTitle>Membres de l'équipe</CardTitle>
              <CardDescription>Statut actuel de votre équipe</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTeamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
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
                    {getTeamStatusBadge(member.status)}
                  </div>
                ))}
                <Link href="/manager/team">
                  <Button variant="outline" className="w-full mt-2 bg-transparent">
                    Voir toute l'équipe
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Pending Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Demandes en attente</CardTitle>
              <CardDescription>Demandes nécessitant votre validation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingRequests.length > 0 ? (
                  <>
                    {pendingRequests.slice(0, 3).map((request) => (
                      <div
                        key={request.id}
                        className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{request.employeeName}</p>
                          <p className="text-xs text-muted-foreground">{getTypeLabel(request.type)}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(request.startDate).toLocaleDateString("fr-FR")} -{" "}
                            {new Date(request.endDate).toLocaleDateString("fr-FR")}
                          </p>
                          <p className="text-xs text-muted-foreground">{request.duration} jour(s)</p>
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-green-600 hover:text-green-700">
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Link href="/manager/requests">
                      <Button variant="outline" className="w-full mt-2 bg-transparent">
                        Voir toutes les demandes
                      </Button>
                    </Link>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-sm text-muted-foreground">Aucune demande en attente</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Activité récente</CardTitle>
            <CardDescription>Dernières demandes de votre équipe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentRequests.map((request) => (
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
                      <p className="text-xs text-muted-foreground">
                        {getTypeLabel(request.type)} - {request.duration} jour(s) -{" "}
                        {new Date(request.startDate).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(request.status)}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
