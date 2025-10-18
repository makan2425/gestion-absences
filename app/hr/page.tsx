"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useAuth } from "@/lib/auth-context"
import { mockLeaveRequests, mockAbsenceStats } from "@/lib/mock-data"
import { Users, Clock, CheckCircle, XCircle, TrendingUp, FileText } from "lucide-react"
import Link from "next/link"

export default function HRDashboardPage() {
  const { user } = useAuth()

  if (!user || user.role !== "hr") {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Accès non autorisé</p>
        </div>
      </DashboardLayout>
    )
  }

  const pendingRequests = mockLeaveRequests.filter((req) => req.status === "pending")
  const approvedRequests = mockLeaveRequests.filter((req) => req.status === "approved")
  const recentRequests = mockLeaveRequests.slice(0, 5)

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

  const approvalRate = ((mockAbsenceStats.approvedRequests / mockAbsenceStats.totalRequests) * 100).toFixed(1)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tableau de bord RH</h1>
            <p className="text-muted-foreground">Gestion des ressources humaines et des absences</p>
          </div>
          <div className="flex gap-2">
            <Link href="/hr/requests">
              <Button size="lg" variant="outline">
                <Clock className="mr-2 h-4 w-4" />
                Demandes ({pendingRequests.length})
              </Button>
            </Link>
            <Link href="/hr/reports">
              <Button size="lg">
                <FileText className="mr-2 h-4 w-4" />
                Rapports
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total demandes</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAbsenceStats.totalRequests}</div>
              <p className="text-xs text-muted-foreground">cette année</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{mockAbsenceStats.pendingRequests}</div>
              <p className="text-xs text-muted-foreground">à traiter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approuvées</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{mockAbsenceStats.approvedRequests}</div>
              <p className="text-xs text-muted-foreground">validées</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux d'approbation</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvalRate}%</div>
              <p className="text-xs text-muted-foreground">cette année</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Statistics Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Statistiques des absences</CardTitle>
              <CardDescription>Vue d'ensemble des demandes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Demandes approuvées</p>
                      <p className="text-xs text-muted-foreground">Validées par les managers</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-green-600">{mockAbsenceStats.approvedRequests}</p>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">En attente</p>
                      <p className="text-xs text-muted-foreground">Nécessitent validation</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-yellow-600">{mockAbsenceStats.pendingRequests}</p>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-red-50 dark:bg-red-950/20">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center">
                      <XCircle className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Demandes rejetées</p>
                      <p className="text-xs text-muted-foreground">Refusées</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-red-600">{mockAbsenceStats.rejectedRequests}</p>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Durée moyenne</p>
                    <p className="text-lg font-semibold">{mockAbsenceStats.averageDuration} jours</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm text-muted-foreground">Type le plus courant</p>
                    <Badge>Congé</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Demandes récentes</CardTitle>
              <CardDescription>Dernières demandes d'absence</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRequests.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-start justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex items-start gap-3">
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
                        <p className="text-xs text-muted-foreground">{getTypeLabel(request.type)}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(request.startDate).toLocaleDateString("fr-FR")} - {request.duration} jour(s)
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(request.status)}
                  </div>
                ))}
                <Link href="/hr/requests">
                  <Button variant="outline" className="w-full mt-2 bg-transparent">
                    Voir toutes les demandes
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>Accès rapide aux fonctionnalités principales</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Link href="/hr/requests">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                  <Clock className="h-6 w-6" />
                  <span className="text-sm">Gérer les demandes</span>
                </Button>
              </Link>
              <Link href="/hr/employees">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Gérer les employés</span>
                </Button>
              </Link>
              <Link href="/hr/reports">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                  <FileText className="h-6 w-6" />
                  <span className="text-sm">Générer des rapports</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
