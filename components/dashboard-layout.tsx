"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { useRouter, usePathname } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LogOut, User, Settings, Home, Calendar, Clock, Users, FileText, BarChart, Menu, Search } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { NotificationCenter } from "./notification-center"
import { Input } from "@/components/ui/input"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout, isAuthenticated } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  if (!user) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  const getNavigationItems = () => {
    const baseItems = [
      { href: "/dashboard", label: "Tableau de bord", icon: Home, roles: ["employee"] },
      { href: "/dashboard/leave", label: "Mes congés", icon: Calendar, roles: ["employee"] },
      { href: "/dashboard/attendance", label: "Présence", icon: Clock, roles: ["employee"] },
      { href: "/dashboard/profile", label: "Profil", icon: User, roles: ["employee"] },
    ]

    const managerItems = [
      { href: "/manager", label: "Tableau de bord", icon: Home, roles: ["manager"] },
      { href: "/manager/requests", label: "Demandes", icon: FileText, roles: ["manager"] },
      { href: "/manager/team", label: "Équipe", icon: Users, roles: ["manager"] },
    ]

    const hrItems = [
      { href: "/hr", label: "Tableau de bord", icon: Home, roles: ["hr"] },
      { href: "/hr/requests", label: "Demandes", icon: FileText, roles: ["hr"] },
      { href: "/hr/employees", label: "Employés", icon: Users, roles: ["hr"] },
      { href: "/hr/reports", label: "Rapports", icon: BarChart, roles: ["hr"] },
    ]

    const directionItems = [
      { href: "/direction", label: "Tableau de bord", icon: Home, roles: ["direction"] },
      { href: "/direction/analytics", label: "Analytiques", icon: BarChart, roles: ["direction"] },
      { href: "/direction/reports", label: "Rapports", icon: FileText, roles: ["direction"] },
    ]

    switch (user.role) {
      case "manager":
        return managerItems
      case "hr":
        return hrItems
      case "direction":
        return directionItems
      default:
        return baseItems
    }
  }

  const navigationItems = getNavigationItems()

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link
              href={
                user.role === "manager"
                  ? "/manager"
                  : user.role === "hr"
                    ? "/hr"
                    : user.role === "direction"
                      ? "/direction"
                      : "/dashboard"
              }
              className="flex items-center gap-3"
            >
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg">GA</span>
              </div>
              <span className="font-bold text-xl text-white hidden sm:inline-block">Gestion Absences</span>
            </Link>

            <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/20">
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 w-64">
              <Search className="h-4 w-4 text-white/70" />
              <Input
                placeholder="Rechercher..."
                className="border-0 bg-transparent text-white placeholder:text-white/70 focus-visible:ring-0 h-auto p-0"
              />
            </div>

            <NotificationCenter />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full hover:bg-white/20">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-white text-blue-600 font-semibold">
                      {getInitials(user.firstName, user.lastName)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    <p className="text-xs leading-none text-muted-foreground capitalize mt-1">
                      {user.role === "employee" && "Employé"}
                      {user.role === "manager" && "Responsable"}
                      {user.role === "hr" && "RH"}
                      {user.role === "direction" && "Direction"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Paramètres</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Déconnexion</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden md:flex w-64 min-h-[calc(100vh-4rem)] bg-white border-r border-border">
          <nav className="flex flex-col gap-1 p-4 w-full">
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Navigation</h3>
            </div>
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-3 h-11",
                      isActive ? "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700" : "hover:bg-gray-100",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
