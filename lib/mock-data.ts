import type { LeaveRequest, LeaveBalance, Notification, TeamMember, AbsenceStats } from "./types"

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: "1",
    employeeId: "1",
    employeeName: "Jean Dupont",
    type: "conge",
    startDate: "2025-02-01",
    endDate: "2025-02-10",
    duration: 10,
    reason: "Vacances familiales",
    status: "pending",
    createdAt: "2025-01-15T10:00:00Z",
    updatedAt: "2025-01-15T10:00:00Z",
  },
  {
    id: "4",
    employeeId: "5",
    employeeName: "Luc Moreau",
    type: "conge",
    startDate: "2025-02-15",
    endDate: "2025-02-20",
    duration: 5,
    reason: "Congés annuels",
    status: "manager_approved",
    managerId: "2",
    managerComment: "Approuvé, période calme pour l'équipe",
    createdAt: "2025-01-12T09:00:00Z",
    updatedAt: "2025-01-13T14:00:00Z",
  },
  {
    id: "2",
    employeeId: "1",
    employeeName: "Jean Dupont",
    type: "permission",
    startDate: "2025-01-20",
    endDate: "2025-01-20",
    duration: 0.5,
    reason: "Rendez-vous médical",
    status: "approved",
    managerId: "2",
    hrId: "3",
    createdAt: "2025-01-10T14:00:00Z",
    updatedAt: "2025-01-11T09:00:00Z",
  },
  {
    id: "3",
    employeeId: "5",
    employeeName: "Luc Moreau",
    type: "maladie",
    startDate: "2025-01-18",
    endDate: "2025-01-19",
    duration: 2,
    reason: "Grippe",
    status: "approved",
    managerId: "2",
    hrId: "3",
    createdAt: "2025-01-18T08:00:00Z",
    updatedAt: "2025-01-18T10:00:00Z",
  },
]

export const mockLeaveBalance: LeaveBalance = {
  userId: "1",
  totalDays: 25,
  usedDays: 5,
  remainingDays: 20,
  pendingDays: 10,
}

export const mockNotifications: Notification[] = [
  {
    id: "1",
    userId: "1",
    type: "request_approved",
    title: "Demande approuvée",
    message: "Votre demande de permission du 20/01 a été approuvée",
    read: false,
    createdAt: "2025-01-11T09:00:00Z",
    relatedRequestId: "2",
  },
  {
    id: "2",
    userId: "1",
    type: "request_pending",
    title: "Demande en attente",
    message: "Votre demande de congé du 01/02 au 10/02 est en cours de traitement",
    read: false,
    createdAt: "2025-01-15T10:00:00Z",
    relatedRequestId: "1",
  },
  {
    id: "3",
    userId: "3",
    type: "manager_approved",
    title: "Nouvelle demande à finaliser",
    message: "La demande de Luc Moreau a été approuvée par le manager et nécessite votre validation finale",
    read: false,
    createdAt: "2025-01-13T14:00:00Z",
    relatedRequestId: "4",
  },
]

export const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Jean Dupont",
    role: "Développeur",
    status: "available",
  },
  {
    id: "5",
    name: "Luc Moreau",
    role: "Développeur",
    status: "on_leave",
  },
  {
    id: "6",
    name: "Claire Petit",
    role: "Designer",
    status: "available",
  },
  {
    id: "7",
    name: "Thomas Roux",
    role: "Chef de projet",
    status: "pending",
  },
]

export const mockAbsenceStats: AbsenceStats = {
  totalRequests: 156,
  approvedRequests: 132,
  pendingRequests: 18,
  rejectedRequests: 6,
  averageDuration: 5.2,
  mostCommonType: "conge",
}
