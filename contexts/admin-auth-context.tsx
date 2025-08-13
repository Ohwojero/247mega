"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AdminUser {
  id: string
  username: string
  email: string
  role: "super_admin" | "admin" | "moderator"
  permissions: string[]
  lastLogin: string
  isActive: boolean
}

interface AdminAuthContextType {
  admin: AdminUser | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
  hasPermission: (permission: string) => boolean
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined)

// Mock admin data for demo purposes
const mockAdmin: AdminUser = {
  id: "admin_1",
  username: "admin",
  email: "admin@247megafx.com",
  role: "super_admin",
  permissions: [
    "users.view",
    "users.edit",
    "users.delete",
    "transactions.view",
    "transactions.manage",
    "contracts.view",
    "contracts.manage",
    "analytics.view",
    "settings.manage",
    "system.manage",
  ],
  lastLogin: new Date().toISOString(),
  isActive: true,
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored admin auth state
    const storedAdmin = localStorage.getItem("247megafx_admin")
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Mock admin authentication - in real app, this would be an API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Demo credentials: admin@247megafx.com / admin123
    if (email === "admin@247megafx.com" && password === "admin123") {
      const adminWithUpdatedLogin = {
        ...mockAdmin,
        lastLogin: new Date().toISOString(),
      }
      setAdmin(adminWithUpdatedLogin)
      localStorage.setItem("247megafx_admin", JSON.stringify(adminWithUpdatedLogin))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setAdmin(null)
    localStorage.removeItem("247megafx_admin")
  }

  const hasPermission = (permission: string): boolean => {
    return admin?.permissions.includes(permission) || false
  }

  const value = {
    admin,
    login,
    logout,
    isAuthenticated: !!admin,
    isLoading,
    hasPermission,
  }

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (context === undefined) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider")
  }
  return context
}
