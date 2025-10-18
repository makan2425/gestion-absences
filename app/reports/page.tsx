"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AbsenceTrendChart } from "@/components/charts/absence-trend-chart"
import { AbsenceTypeChart } from "@/components/charts/absence-type-chart"
import { DepartmentComparisonChart } from "@/components/charts/department-comparison-chart"
import { Download, FileText, TrendingUp, Users, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function ReportsPage() {
  const handleExport = (format: string) => {
    console.log(`Exporting report as ${format}`)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Rapports et Statistiques</h1>
            <p className="text-muted-foreground">Analyses détaillées des absences</p>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="2025">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => handleExport("pdf")}>
              <Download className="h-4 w-4 mr-2" />
              Exporter PDF
            </Button>
            <Button variant="outline" onClick={() => handleExport("excel")}>
              <Download className="h-4 w-4 mr-2" />
              Exporter Excel
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Absences</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">249</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12%</span> vs année précédente
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux d'approbation</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">84.6%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+2.3%</span> vs mois dernier
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Durée moyenne</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5.2 jours</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-amber-600">-0.3j</span> vs année précédente
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Employés concernés</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">Sur 180 employés totaux</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="trends">Tendances</TabsTrigger>
            <TabsTrigger value="departments">Départements</TabsTrigger>
            <TabsTrigger value="predictions">Prédictions IA</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <AbsenceTrendChart />
              <AbsenceTypeChart />
            </div>
            <DepartmentComparisonChart />
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            <AbsenceTrendChart />
            <Card>
              <CardHeader>
                <CardTitle>Analyse des tendances</CardTitle>
                <CardDescription>Insights clés sur les patterns d'absences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 p-4 border rounded-lg">
                  <div className="h-2 w-2 rounded-full bg-green-500 mt-2" />
                  <div>
                    <p className="font-medium">Pic estival identifié</p>
                    <p className="text-sm text-muted-foreground">
                      Les absences augmentent de 45% en juillet-août, principalement des congés annuels
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 border rounded-lg">
                  <div className="h-2 w-2 rounded-full bg-amber-500 mt-2" />
                  <div>
                    <p className="font-medium">Augmentation des arrêts maladie</p>
                    <p className="text-sm text-muted-foreground">
                      +18% d'arrêts maladie en période hivernale (décembre-février)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 border rounded-lg">
                  <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <p className="font-medium">Stabilité des permissions</p>
                    <p className="text-sm text-muted-foreground">
                      Les demandes de permission restent constantes tout au long de l'année
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="departments" className="space-y-4">
            <DepartmentComparisonChart />
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Top 5 départements</CardTitle>
                  <CardDescription>Départements avec le plus d'absences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Ventes", count: 68, percentage: 27 },
                      { name: "IT", count: 55, percentage: 22 },
                      { name: "Marketing", count: 47, percentage: 19 },
                      { name: "RH", count: 38, percentage: 15 },
                      { name: "Finance", count: 37, percentage: 15 },
                    ].map((dept) => (
                      <div key={dept.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="font-medium">{dept.name}</div>
                          <Badge variant="secondary">{dept.count} absences</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">{dept.percentage}%</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Taux d'approbation par département</CardTitle>
                  <CardDescription>Pourcentage de demandes approuvées</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Finance", rate: 92 },
                      { name: "RH", rate: 89 },
                      { name: "IT", rate: 87 },
                      { name: "Marketing", rate: 85 },
                      { name: "Ventes", rate: 81 },
                    ].map((dept) => (
                      <div key={dept.name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{dept.name}</span>
                          <span className="text-muted-foreground">{dept.rate}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${dept.rate}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-4">
            <Card className="border-primary/50 bg-primary/5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Prédictions IA</CardTitle>
                    <CardDescription>Analyse prédictive basée sur l'historique</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg bg-card">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">Prochaines 4 semaines</h4>
                    <Badge>Confiance: 87%</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Le modèle prédit une augmentation de 23% des demandes de congés dans les 4 prochaines semaines
                  </p>
                  <div className="grid gap-2">
                    <div className="flex justify-between text-sm">
                      <span>Semaine 1</span>
                      <span className="font-medium">12-15 demandes</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Semaine 2</span>
                      <span className="font-medium">18-22 demandes</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Semaine 3</span>
                      <span className="font-medium">15-19 demandes</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Semaine 4</span>
                      <span className="font-medium">10-14 demandes</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg bg-card">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">Risques identifiés</h4>
                    <Badge variant="destructive">Attention</Badge>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-0.5">•</span>
                      <span>Département IT: 40% de l'équipe en congé simultanément la semaine du 15/02</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>Pic d'absences maladie prévu en mars (période grippale)</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 border rounded-lg bg-card">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">Recommandations</h4>
                    <Badge variant="secondary">Actionnable</Badge>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">✓</span>
                      <span>Planifier des ressources supplémentaires pour le département IT mi-février</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">✓</span>
                      <span>Encourager la vaccination grippale pour réduire les absences maladie</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">✓</span>
                      <span>Limiter les congés simultanés à 30% par équipe pendant les périodes critiques</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
