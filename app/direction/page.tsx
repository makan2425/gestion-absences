"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { mockAbsenceStats } from "@/lib/mock-data"
import { TrendingUp, TrendingDown, Users, Calendar, BarChart, FileText, Building } from "lucide-react"
import Link from "next/link"

export default function DirectionDashboardPage() {
  const { user } = useAuth()

  if (!user || user.role !== "direction") {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Accès non autorisé</p>
        </div>
      </DashboardLayout>
    )
  }

  const approvalRate = ((mockAbsenceStats.approvedRequests / mockAbsenceStats.totalRequests) * 100).toFixed(1)
  const pendingRate = ((mockAbsenceStats.pendingRequests / mockAbsenceStats.totalRequests) * 100).toFixed(1)

  // Mock department data
  const departments = [
    { name: "Développement", employees: 12, absenceRate: 8.5, trend: "up" },
    { name: "Design", employees: 5, absenceRate: 6.2, trend: "down" },
    { name: "Marketing", employees: 8, absenceRate: 7.8, trend: "up" },
    { name: "RH", employees: 3, absenceRate: 5.1, trend: "down" },
  ]

  const totalEmployees = departments.reduce((sum, dept) => sum + dept.employees, 0)
  const avgAbsenceRate = (departments.reduce((sum, dept) => sum + dept.absenceRate, 0) / departments.length).toFixed(1)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tableau de bord Direction</h1>
            <p className="text-muted-foreground">Vue d'ensemble stratégique de l'entreprise</p>
          </div>
          <div className="flex gap-2">
            <Link href="/direction/analytics">
              <Button size="lg" variant="outline">
                <BarChart className="mr-2 h-4 w-4" />
                Analytiques
              </Button>
            </Link>
            <Link href="/direction/reports">
              <Button size="lg">
                <FileText className="mr-2 h-4 w-4" />
                Rapports
              </Button>
            </Link>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Employés totaux</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalEmployees}</div>
              <p className="text-xs text-muted-foreground">dans l'entreprise</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux d'absence moyen</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgAbsenceRate}%</div>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingDown className="h-3 w-3" />
                <span>-2.3% vs mois dernier</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux d'approbation</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{approvalRate}%</div>
              <p className="text-xs text-muted-foreground">demandes approuvées</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Demandes en attente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{mockAbsenceStats.pendingRequests}</div>
              <p className="text-xs text-muted-foreground">{pendingRate}% du total</p>
            </CardContent>
          </Card>
        </div>

        {/* Department Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Vue par département</CardTitle>
            <CardDescription>Performance et taux d'absence par département</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departments.map((dept) => (
                <div key={dept.name} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Building className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{dept.name}</p>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">{dept.employees} employés</span>
                          <Badge
                            className={
                              dept.absenceRate < 7
                                ? "bg-green-500/10 text-green-700 dark:text-green-400"
                                : dept.absenceRate < 9
                                  ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                                  : "bg-red-500/10 text-red-700 dark:text-red-400"
                            }
                          >
                            {dept.absenceRate}% d'absence
                          </Badge>
                          {dept.trend === "up" ? (
                            <div className="flex items-center gap-1 text-xs text-red-600">
                              <TrendingUp className="h-3 w-3" />
                              <span>+1.2%</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-xs text-green-600">
                              <TrendingDown className="h-3 w-3" />
                              <span>-0.8%</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className={
                            dept.absenceRate < 7
                              ? "h-full bg-green-600"
                              : dept.absenceRate < 9
                                ? "h-full bg-yellow-600"
                                : "h-full bg-red-600"
                          }
                          style={{ width: `${dept.absenceRate * 10}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Company Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Statistiques globales</CardTitle>
              <CardDescription>Indicateurs clés de l'entreprise</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                  <div>
                    <p className="text-sm font-medium">Total demandes</p>
                    <p className="text-xs text-muted-foreground">Cette année</p>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{mockAbsenceStats.totalRequests}</p>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                  <div>
                    <p className="text-sm font-medium">Durée moyenne</p>
                    <p className="text-xs text-muted-foreground">Par demande</p>
                  </div>
                  <p className="text-2xl font-bold text-green-600">{mockAbsenceStats.averageDuration} jours</p>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50 dark:bg-purple-950/20">
                  <div>
                    <p className="text-sm font-medium">Type le plus courant</p>
                    <p className="text-xs text-muted-foreground">Catégorie principale</p>
                  </div>
                  <Badge className="bg-purple-600 text-white">Congé</Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20">
                  <div>
                    <p className="text-sm font-medium">Productivité</p>
                    <p className="text-xs text-muted-foreground">Taux de présence</p>
                  </div>
                  <p className="text-2xl font-bold text-orange-600">91.5%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Tendances mensuelles</CardTitle>
              <CardDescription>Évolution des absences sur 6 mois</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { month: "Janvier", requests: 28, rate: 8.2 },
                  { month: "Février", requests: 24, rate: 7.5 },
                  { month: "Mars", requests: 31, rate: 9.1 },
                  { month: "Avril", requests: 26, rate: 7.8 },
                  { month: "Mai", requests: 22, rate: 6.9 },
                  { month: "Juin", requests: 25, rate: 7.4 },
                ].map((data) => (
                  <div key={data.month} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{data.month}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-muted-foreground">{data.requests} demandes</span>
                        <span className="font-medium">{data.rate}%</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${data.rate * 10}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Actions stratégiques</CardTitle>
            <CardDescription>Accès rapide aux outils de direction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <Link href="/direction/analytics">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                  <BarChart className="h-6 w-6" />
                  <span className="text-sm">Analytiques avancées</span>
                </Button>
              </Link>
              <Link href="/direction/reports">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                  <FileText className="h-6 w-6" />
                  <span className="text-sm">Rapports exécutifs</span>
                </Button>
              </Link>
              <Link href="/hr/employees">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Gestion RH</span>
                </Button>
              </Link>
              <Link href="/hr/requests">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                  <Calendar className="h-6 w-6" />
                  <span className="text-sm">Demandes globales</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
