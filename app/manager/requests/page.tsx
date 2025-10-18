"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { useNotifications } from "@/lib/notification-context"
import { mockLeaveRequests } from "@/lib/mock-data"
import { CheckCircle, XCircle, Eye } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function ManagerRequestsPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const { addNotification } = useNotifications()
  const [selectedRequest, setSelectedRequest] = useState<(typeof mockLeaveRequests)[0] | null>(null)
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(null)
  const [comment, setComment] = useState("")

  if (!user || user.role !== "manager") {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Accès non autorisé</p>
        </div>
      </DashboardLayout>
    )
  }

  const teamRequests = mockLeaveRequests.filter((req) => req.employeeId !== user.id)
  const pendingRequests = teamRequests.filter((req) => req.status === "pending")
  const managerApprovedRequests = teamRequests.filter((req) => req.status === "manager_approved")
  const approvedRequests = teamRequests.filter((req) => req.status === "approved")
  const rejectedRequests = teamRequests.filter((req) => req.status === "rejected")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">Approuvé</Badge>
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-700 dark:text-red-400">Rejeté</Badge>
      case "manager_approved":
        return <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400">En attente RH</Badge>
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

  const handleAction = (request: (typeof mockLeaveRequests)[0], action: "approve" | "reject") => {
    setSelectedRequest(request)
    setActionType(action)
  }

  const handleConfirmAction = () => {
    if (!selectedRequest || !actionType) return

    if (actionType === "approve") {
      addNotification({
        userId: "3",
        type: "manager_approved",
        title: "Nouvelle demande à finaliser",
        message: `La demande de ${selectedRequest.employeeName} a été approuvée par le manager et nécessite votre validation finale`,
        read: false,
        relatedRequestId: selectedRequest.id,
      })

      toast({
        title: "Demande approuvée",
        description: `La demande de ${selectedRequest.employeeName} a été transmise au service RH pour validation finale.`,
      })
    } else {
      toast({
        title: "Demande rejetée",
        description: `La demande de ${selectedRequest.employeeName} a été rejetée.`,
      })
    }

    setSelectedRequest(null)
    setActionType(null)
    setComment("")
  }

  const RequestsTable = ({ requests }: { requests: typeof teamRequests }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Employé</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Date début</TableHead>
          <TableHead>Date fin</TableHead>
          <TableHead>Durée</TableHead>
          <TableHead>Statut</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.length > 0 ? (
          requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="font-medium">{request.employeeName}</TableCell>
              <TableCell>{getTypeLabel(request.type)}</TableCell>
              <TableCell>{new Date(request.startDate).toLocaleDateString("fr-FR")}</TableCell>
              <TableCell>{new Date(request.endDate).toLocaleDateString("fr-FR")}</TableCell>
              <TableCell>{request.duration} jour(s)</TableCell>
              <TableCell>{getStatusBadge(request.status)}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => {
                      setSelectedRequest(request)
                      setActionType(null)
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {request.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-green-600 hover:text-green-700"
                        onClick={() => handleAction(request, "approve")}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                        onClick={() => handleAction(request, "reject")}
                      >
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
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
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Demandes d'absence</h1>
          <p className="text-muted-foreground">Gérez les demandes de votre équipe</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingRequests.length}</div>
              <p className="text-xs text-muted-foreground">demandes à traiter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente RH</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{managerApprovedRequests.length}</div>
              <p className="text-xs text-muted-foreground">validation RH requise</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approuvées</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{approvedRequests.length}</div>
              <p className="text-xs text-muted-foreground">demandes validées</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rejetées</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{rejectedRequests.length}</div>
              <p className="text-xs text-muted-foreground">demandes refusées</p>
            </CardContent>
          </Card>
        </div>

        {/* Requests Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Toutes les demandes</CardTitle>
            <CardDescription>Consultez et gérez les demandes de votre équipe</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="pending" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="pending">En attente ({pendingRequests.length})</TabsTrigger>
                <TabsTrigger value="manager_approved">En attente RH ({managerApprovedRequests.length})</TabsTrigger>
                <TabsTrigger value="all">Toutes ({teamRequests.length})</TabsTrigger>
                <TabsTrigger value="approved">Approuvées ({approvedRequests.length})</TabsTrigger>
                <TabsTrigger value="rejected">Rejetées ({rejectedRequests.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="pending" className="mt-6">
                <RequestsTable requests={pendingRequests} />
              </TabsContent>

              <TabsContent value="manager_approved" className="mt-6">
                <RequestsTable requests={managerApprovedRequests} />
              </TabsContent>

              <TabsContent value="all" className="mt-6">
                <RequestsTable requests={teamRequests} />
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

      {/* Action Dialog */}
      <Dialog
        open={!!selectedRequest}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedRequest(null)
            setActionType(null)
            setComment("")
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "approve" && "Approuver la demande"}
              {actionType === "reject" && "Rejeter la demande"}
              {!actionType && "Détails de la demande"}
            </DialogTitle>
            <DialogDescription>
              {selectedRequest && (
                <div className="space-y-2 mt-4">
                  <p>
                    <strong>Employé:</strong> {selectedRequest.employeeName}
                  </p>
                  <p>
                    <strong>Type:</strong> {getTypeLabel(selectedRequest.type)}
                  </p>
                  <p>
                    <strong>Période:</strong> {new Date(selectedRequest.startDate).toLocaleDateString("fr-FR")} -{" "}
                    {new Date(selectedRequest.endDate).toLocaleDateString("fr-FR")}
                  </p>
                  <p>
                    <strong>Durée:</strong> {selectedRequest.duration} jour(s)
                  </p>
                  <p>
                    <strong>Motif:</strong> {selectedRequest.reason}
                  </p>
                  <p>
                    <strong>Statut:</strong> {getStatusBadge(selectedRequest.status)}
                  </p>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>

          {actionType && (
            <div className="space-y-2">
              <Label htmlFor="comment">
                {actionType === "approve" ? "Commentaire pour le RH (optionnel)" : "Motif du rejet"}
              </Label>
              <Textarea
                id="comment"
                placeholder={
                  actionType === "approve"
                    ? "Ajoutez un commentaire pour le service RH..."
                    : "Expliquez le motif du rejet..."
                }
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
              />
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedRequest(null)
                setActionType(null)
                setComment("")
              }}
            >
              Annuler
            </Button>
            {actionType === "approve" && (
              <Button onClick={handleConfirmAction} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="mr-2 h-4 w-4" />
                Approuver et transmettre au RH
              </Button>
            )}
            {actionType === "reject" && (
              <Button onClick={handleConfirmAction} variant="destructive">
                <XCircle className="mr-2 h-4 w-4" />
                Rejeter
              </Button>
            )}
            {!actionType && selectedRequest?.status === "pending" && (
              <>
                <Button onClick={() => setActionType("approve")} className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approuver
                </Button>
                <Button onClick={() => setActionType("reject")} variant="destructive">
                  <XCircle className="mr-2 h-4 w-4" />
                  Rejeter
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
