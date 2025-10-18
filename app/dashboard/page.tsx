"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { mockLeaveBalance, mockLeaveRequests, mockNotifications } from "@/lib/mock-data"
import { Calendar, Clock, FileText, Plus, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) return null

  // Filter requests for current user
  const userRequests = mockLeaveRequests.filter((req) => req.employeeId === user.id)
  const pendingRequests = userRequests.filter((req) => req.status === "pending")
  const recentRequests = userRequests.slice(0, 3)

  // Get unread notifications
  const unreadNotifications = mockNotifications.filter((notif) => !notif.read && notif.userId === user.id)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">Approuvé</Badge>
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-700 dark:text-red-400">Rejeté</Badge>
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">En attente</Badge>
      case "manager_approved":
        return <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400">Validé Manager</Badge>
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

  const usagePercentage = (mockLeaveBalance.usedDays / mockLeaveBalance.totalDays) * 100

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">
              Bonjour, {user.firstName} {user.lastName}
            </h1>
            <p className="text-muted-foreground mt-1">Bienvenue sur votre tableau de bord</p>
          </div>
          <Link href="/dashboard/leave/new">
            <Button size="lg" className="w-full md:w-auto shadow-lg shadow-blue-600/30">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle demande
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="stat-card-orange border-0 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/90">Jours restants</CardTitle>
              <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{mockLeaveBalance.remainingDays}</div>
              <p className="text-xs text-white/80 mt-1">sur {mockLeaveBalance.totalDays} jours</p>
              <div className="flex items-center gap-1 mt-3 text-white/90">
                <TrendingUp className="h-3 w-3" />
                <span className="text-xs font-medium">+12% ce mois</span>
              </div>
            </CardContent>
          </Card>

          <Card className="stat-card-red border-0 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/90">Jours utilisés</CardTitle>
              <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{mockLeaveBalance.usedDays}</div>
              <p className="text-xs text-white/80 mt-1">{usagePercentage.toFixed(0)}% utilisé</p>
              <div className="flex items-center gap-1 mt-3 text-white/90">
                <TrendingDown className="h-3 w-3" />
                <span className="text-xs font-medium">-5% vs année dernière</span>
              </div>
            </CardContent>
          </Card>

          <Card className="stat-card-green border-0 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/90">En attente</CardTitle>
              <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
                <Clock className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{mockLeaveBalance.pendingDays}</div>
              <p className="text-xs text-white/80 mt-1">{pendingRequests.length} demandes</p>
              <div className="flex items-center gap-1 mt-3 text-white/90">
                <ArrowUpRight className="h-3 w-3" />
                <span className="text-xs font-medium">Traitement rapide</span>
              </div>
            </CardContent>
          </Card>

          <Card className="stat-card-blue border-0 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/90">Notifications</CardTitle>
              <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{unreadNotifications.length}</div>
              <p className="text-xs text-white/80 mt-1">non lues</p>
              <div className="flex items-center gap-1 mt-3 text-white/90">
                <TrendingUp className="h-3 w-3" />
                <span className="text-xs font-medium">3 nouvelles aujourd'hui</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl">Solde de congés</CardTitle>
              <CardDescription>Votre utilisation des congés cette année</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Utilisés</span>
                  <span className="font-medium">
                    {mockLeaveBalance.usedDays} / {mockLeaveBalance.totalDays} jours
                  </span>
                </div>
                <Progress value={usagePercentage} className="h-2" />
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold">{mockLeaveBalance.totalDays}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Utilisés</p>
                  <p className="text-2xl font-bold text-blue-600">{mockLeaveBalance.usedDays}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Restants</p>
                  <p className="text-2xl font-bold text-green-600">{mockLeaveBalance.remainingDays}</p>
                </div>
              </div>

              <Link href="/dashboard/leave">
                <Button variant="outline" className="w-full bg-transparent">
                  Voir l'historique complet
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl">Demandes récentes</CardTitle>
              <CardDescription>Vos dernières demandes d'absence</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRequests.length > 0 ? (
                  <>
                    {recentRequests.map((request) => (
                      <div
                        key={request.id}
                        className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{getTypeLabel(request.type)}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(request.startDate).toLocaleDateString("fr-FR")} -{" "}
                            {new Date(request.endDate).toLocaleDateString("fr-FR")}
                          </p>
                          <p className="text-xs text-muted-foreground">{request.duration} jour(s)</p>
                        </div>
                        {getStatusBadge(request.status)}
                      </div>
                    ))}
                    <Link href="/dashboard/leave">
                      <Button variant="outline" className="w-full mt-2 bg-transparent">
                        Voir toutes les demandes
                      </Button>
                    </Link>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-sm text-muted-foreground">Aucune demande récente</p>
                    <Link href="/dashboard/leave/new">
                      <Button variant="outline" className="mt-4 bg-transparent">
                        Créer une demande
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {unreadNotifications.length > 0 && (
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl">Notifications récentes</CardTitle>
              <CardDescription>Mises à jour sur vos demandes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {unreadNotifications.map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{notification.title}</p>
                      <p className="text-xs text-muted-foreground">{notification.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(notification.createdAt).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
