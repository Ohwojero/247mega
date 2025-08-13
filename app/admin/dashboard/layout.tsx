"use client"

import type React from "react"
import { AdminProtectedRoute } from "@/components/admin-protected-route"

export default function AdminDashboardLayoutWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminProtectedRoute>{children}</AdminProtectedRoute>
}
