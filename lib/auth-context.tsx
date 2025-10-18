"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User } from "./types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: "1",
    email: "employe@example.com",
    firstName: "Jean",
    lastName: "Dupont",
    role: "employee",
    department: "Développement",
    managerId: "2",
  },
  {
    id: "2",
    email: "manager@example.com",
    firstName: "Marie",
    lastName: "Martin",
    role: "manager",
    department: "Développement",
  },
  {
    id: "3",
    email: "rh@example.com",
    firstName: "Sophie",
    lastName: "Bernard",
    role: "hr",
    department: "Ressources Humaines",
  },
  {
    id: "4",
    email: "direction@example.com",
    firstName: "Pierre",
    lastName: "Dubois",
    role: "direction",
    department: "Direction",
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = async (email: string, password: string) => {
    // Mock authentication
    const foundUser = mockUsers.find((u) => u.email === email)
    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem("user", JSON.stringify(foundUser))
    } else {
      throw new Error("Identifiants invalides")
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
