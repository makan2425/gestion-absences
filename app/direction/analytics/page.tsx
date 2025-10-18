"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { TrendingUp, TrendingDown, Calendar, Users, BarChart, Download } from "lucide-react"

export default function AnalyticsPage() {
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytiques avancées</h1>
            <p className="text-muted-foreground">Analyses détaillées et prédictions</p>
          </div>
          <Button size="lg">
            <Download className="mr-2 h-4 w-4" />
            Exporter les données
          </Button>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux de présence</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">91.5%</div>
              <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>+2.1% vs trimestre précédent</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Coût des absences</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45 280€</div>
              <div className="flex items-center gap-1 text-xs text-red-600 mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>+5.2% vs trimestre précédent</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Satisfaction employés</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">87%</div>
              <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>+3.5% vs année dernière</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Productivité</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">94.2%</div>
              <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>+1.8% vs mois dernier</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Analyses détaillées</CardTitle>
            <CardDescription>Explorez les données par catégorie</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="trends" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="trends">Tendances</TabsTrigger>
                <TabsTrigger value="departments">Départements</TabsTrigger>
                <TabsTrigger value="types">Types d'absence</TabsTrigger>
                <TabsTrigger value="predictions">Prédictions</TabsTrigger>
              </TabsList>

              <TabsContent value="trends" className="mt-6 space-y-4">
                <div className="space-y-4">
                  <h3 className="font-semibold">Évolution annuelle</h3>
                  {[
                    { quarter: "T1 2025", requests: 83, trend: "down", change: -3.2 },
                    { quarter: "T4 2024", requests: 86, trend: "up", change: 2.1 },
                    { quarter: "T3 2024", requests: 84, trend: "down", change: -1.5 },
                    { quarter: "T2 2024", requests: 85, trend: "up", change: 4.3 },
                  ].map((data) => (
                    <div key={data.quarter} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{data.quarter}</p>
                          <p className="text-sm text-muted-foreground">{data.requests} demandes</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {data.trend === "up" ? (
                          <Badge className="bg-red-500/10 text-red-700 dark:text-red-400">
                            <TrendingUp className="h-3 w-3 mr-1" />+{data.change}%
                          </Badge>
                        ) : (
                          <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">
                            <TrendingDown className="h-3 w-3 mr-1" />
                            {data.change}%
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="departments" className="mt-6 space-y-4">
                <div className="space-y-4">
                  <h3 className="font-semibold">Performance par département</h3>
                  {[
                    { name: "Développement", rate: 8.5, employees: 12, color: "blue" },
                    { name: "Design", rate: 6.2, employees: 5, color: "purple" },
                    { name: "Marketing", rate: 7.8, employees: 8, color: "orange" },
                    { name: "RH", rate: 5.1, employees: 3, color: "green" },
                  ].map((dept) => (
                    <div key={dept.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{dept.name}</p>
                          <p className="text-sm text-muted-foreground">{dept.employees} employés</p>
                        </div>
                        <Badge
                          className={
                            dept.rate < 7
                              ? "bg-green-500/10 text-green-700 dark:text-green-400"
                              : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                          }
                        >
                          {dept.rate}% d'absence
                        </Badge>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full bg-${dept.color}-600`} style={{ width: `${dept.rate * 10}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="types" className="mt-6 space-y-4">
                <div className="space-y-4">
                  <h3 className="font-semibold">Répartition par type</h3>
                  {[
                    { type: "Congés", count: 85, percentage: 54, color: "blue" },
                    { type: "Permissions", count: 48, percentage: 31, color: "purple" },
                    { type: "Maladie", count: 23, percentage: 15, color: "orange" },
                  ].map((data) => (
                    <div key={data.type} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{data.type}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{data.count} demandes</span>
                          <Badge>{data.percentage}%</Badge>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full bg-${data.color}-600`} style={{ width: `${data.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="predictions" className="mt-6 space-y-4">
                <div className="space-y-4">
                  <h3 className="font-semibold">Prédictions pour les 3 prochains mois</h3>
                  <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-100">Pic d'absences prévu</p>
                        <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                          Juillet-Août: Augmentation estimée de 35% des demandes de congés
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
                    <div className="flex items-start gap-3">
                      <TrendingDown className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-green-900 dark:text-green-100">Amélioration attendue</p>
                        <p className="text-sm text-green-800 dark:text-green-200 mt-1">
                          Septembre: Retour à la normale avec une baisse de 20% des absences
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-yellow-900 dark:text-yellow-100">Recommandation</p>
                        <p className="text-sm text-yellow-800 dark:text-yellow-200 mt-1">
                          Planifier les ressources critiques pour la période estivale
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
