export type UserRole = "employee" | "manager" | "hr" | "direction"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  department: string
  managerId?: string
  avatar?: string
}

export interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  type: "conge" | "permission" | "maladie"
  startDate: string
  endDate: string
  duration: number
  reason: string
  status: "pending" | "manager_approved" | "approved" | "rejected"
  managerId?: string
  managerComment?: string
  hrId?: string
  hrComment?: string
  createdAt: string
  updatedAt: string
}

export interface LeaveBalance {
  userId: string
  totalDays: number
  usedDays: number
  remainingDays: number
  pendingDays: number
}

export interface Notification {
  id: string
  userId: string
  type: "request_submitted" | "request_approved" | "request_rejected" | "request_pending" | "manager_approved"
  title: string
  message: string
  read: boolean
  createdAt: string
  relatedRequestId?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  status: "available" | "on_leave" | "pending"
  avatar?: string
}

export interface AbsenceStats {
  totalRequests: number
  approvedRequests: number
  pendingRequests: number
  rejectedRequests: number
  averageDuration: number
  mostCommonType: string
}
