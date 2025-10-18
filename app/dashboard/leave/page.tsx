"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { mockLeaveRequests, mockLeaveBalance } from "@/lib/mock-data"
import { Plus, Calendar, Filter } from "lucide-react"
import Link from "next/link"

export default function LeavePage() {
  const { user } = useAuth()

  if (!user) return null

  const userRequests = mockLeaveRequests.filter((req) => req.employeeId === user.id)
  const pendingRequests = userRequests.filter((req) => req.status === "pending")
  const approvedRequests = userRequests.filter((req) => req.status === "approved")
  const rejectedRequests = userRequests.filter((req) => req.status === "rejected")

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

  const RequestsTable = ({ requests }: { requests: typeof userRequests }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Type</TableHead>
          <TableHead>Date début</TableHead>
          <TableHead>Date fin</TableHead>
          <TableHead>Durée</TableHead>
          <TableHead>Motif</TableHead>
          <TableHead>Statut</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.length > 0 ? (
          requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="font-medium">{getTypeLabel(request.type)}</TableCell>
              <TableCell>{new Date(request.startDate).toLocaleDateString("fr-FR")}</TableCell>
              <TableCell>{new Date(request.endDate).toLocaleDateString("fr-FR")}</TableCell>
              <TableCell>{request.duration} jour(s)</TableCell>
              <TableCell className="max-w-xs truncate">{request.reason}</TableCell>
              <TableCell>{getStatusBadge(request.status)}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
              Aucune demande trouvée
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Mes congés</h1>
            <p className="text-muted-foreground">Gérez vos demandes d'absence</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="lg">
              <Filter className="mr-2 h-4 w-4" />
              Filtrer
            </Button>
            <Link href="/dashboard/leave/new">
              <Button size="lg">
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle demande
              </Button>
            </Link>
          </div>
        </div>

        {/* Balance Summary */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockLeaveBalance.totalDays}</div>
              <p className="text-xs text-muted-foreground">jours par an</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Utilisés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{mockLeaveBalance.usedDays}</div>
              <p className="text-xs text-muted-foreground">jours pris</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{mockLeaveBalance.pendingDays}</div>
              <p className="text-xs text-muted-foreground">jours en validation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Restants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{mockLeaveBalance.remainingDays}</div>
              <p className="text-xs text-muted-foreground">jours disponibles</p>
            </CardContent>
          </Card>
        </div>

        {/* Requests Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Historique des demandes</CardTitle>
            <CardDescription>Consultez toutes vos demandes d'absence</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">Toutes ({userRequests.length})</TabsTrigger>
                <TabsTrigger value="pending">En attente ({pendingRequests.length})</TabsTrigger>
                <TabsTrigger value="approved">Approuvées ({approvedRequests.length})</TabsTrigger>
                <TabsTrigger value="rejected">Rejetées ({rejectedRequests.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <RequestsTable requests={userRequests} />
              </TabsContent>

              <TabsContent value="pending" className="mt-6">
                <RequestsTable requests={pendingRequests} />
              </TabsContent>

              <TabsContent value="approved" className="mt-6">
                <RequestsTable requests={approvedRequests} />
              </TabsContent>

              <TabsContent value="rejected" className="mt-6">
                <RequestsTable requests={rejectedRequests} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
