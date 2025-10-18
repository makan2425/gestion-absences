"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { mockAbsenceStats } from "@/lib/mock-data"
import { Download, FileText, Calendar, TrendingUp, Users, BarChart } from "lucide-react"

export default function DirectionReportsPage() {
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Rapports exécutifs</h1>
            <p className="text-muted-foreground">Rapports stratégiques pour la direction</p>
          </div>
          <Button size="lg">
            <Download className="mr-2 h-4 w-4" />
            Tout exporter
          </Button>
        </div>

        {/* Executive Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Résumé exécutif</CardTitle>
            <CardDescription>Vue d'ensemble des indicateurs clés</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                <div className="flex items-center gap-3 mb-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100">Total demandes</p>
                </div>
                <p className="text-2xl font-bold text-blue-600">{mockAbsenceStats.totalRequests}</p>
                <p className="text-xs text-blue-800 dark:text-blue-200 mt-1">Cette année</p>
              </div>

              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <p className="text-sm font-medium text-green-900 dark:text-green-100">Taux d'approbation</p>
                </div>
                <p className="text-2xl font-bold text-green-600">{approvalRate}%</p>
                <p className="text-xs text-green-800 dark:text-green-200 mt-1">Demandes validées</p>
              </div>

              <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-950/20">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  <p className="text-sm font-medium text-purple-900 dark:text-purple-100">Durée moyenne</p>
                </div>
                <p className="text-2xl font-bold text-purple-600">{mockAbsenceStats.averageDuration}</p>
                <p className="text-xs text-purple-800 dark:text-purple-200 mt-1">Jours par demande</p>
              </div>

              <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="h-5 w-5 text-orange-600" />
                  <p className="text-sm font-medium text-orange-900 dark:text-orange-100">Taux de présence</p>
                </div>
                <p className="text-2xl font-bold text-orange-600">91.5%</p>
                <p className="text-xs text-orange-800 dark:text-orange-200 mt-1">Moyenne entreprise</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Rapports disponibles</CardTitle>
            <CardDescription>Téléchargez les rapports détaillés</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                {
                  title: "Rapport mensuel - Janvier 2025",
                  description: "Analyse complète des absences du mois",
                  date: "01/02/2025",
                  size: "2.4 MB",
                  type: "PDF",
                },
                {
                  title: "Rapport trimestriel - T1 2025",
                  description: "Vue d'ensemble du premier trimestre",
                  date: "01/04/2025",
                  size: "5.8 MB",
                  type: "PDF",
                },
                {
                  title: "Analyse départementale",
                  description: "Performance par département",
                  date: "15/01/2025",
                  size: "3.2 MB",
                  type: "PDF",
                },
                {
                  title: "Données brutes 2025",
                  description: "Export complet des données",
                  date: "01/01/2025",
                  size: "1.1 MB",
                  type: "CSV",
                },
                {
                  title: "Rapport annuel 2024",
                  description: "Bilan complet de l'année 2024",
                  date: "31/12/2024",
                  size: "12.5 MB",
                  type: "PDF",
                },
              ].map((report, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{report.title}</p>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted-foreground">{report.date}</span>
                        <Badge variant="outline">{report.type}</Badge>
                        <span className="text-xs text-muted-foreground">{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Custom Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Générer un rapport personnalisé</CardTitle>
            <CardDescription>Créez des rapports sur mesure selon vos besoins</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Button variant="outline" className="h-24 flex flex-col gap-2 bg-transparent">
                <BarChart className="h-6 w-6" />
                <span className="text-sm">Rapport par période</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col gap-2 bg-transparent">
                <Users className="h-6 w-6" />
                <span className="text-sm">Rapport par département</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col gap-2 bg-transparent">
                <Calendar className="h-6 w-6" />
                <span className="text-sm">Rapport par type</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
