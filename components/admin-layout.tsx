"use client"

import type React from "react"
import { useAdminAuth } from "@/contexts/admin-auth-context"
import { Button } from "@/components/ui/button"
import { ZaminerLogo } from "@/components/zaminer-logo"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  CreditCard,
  ArrowUpRight,
  ShoppingCart,
  BarChart3,
  Settings,
  Shield,
  Database,
  Bell,
  LogOut,
  UserCheck,
  Activity,
} from "lucide-react"

const navigationItems = [
  {
    title: "Dashboard",
    items: [
      { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
      { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
      { name: "Activity Log", href: "/admin/activity", icon: Activity },
    ],
  },
  {
    title: "User Management",
    items: [
      { name: "All Users", href: "/admin/users", icon: Users },
      { name: "User Verification", href: "/admin/users/verification", icon: UserCheck },
      { name: "VIP Management", href: "/admin/users/vip", icon: Shield },
    ],
  },
  {
    title: "Financial Management",
    items: [
      { name: "Transactions", href: "/admin/transactions", icon: CreditCard },
      { name: "Withdrawals", href: "/admin/withdrawals", icon: ArrowUpRight },
      { name: "Deposits", href: "/admin/deposits", icon: Database },
    ],
  },
  {
    title: "Platform Management",
    items: [
      { name: "Mining Contracts", href: "/admin/contracts", icon: ShoppingCart },
      { name: "Notifications", href: "/admin/notifications", icon: Bell },
      { name: "System Settings", href: "/admin/settings", icon: Settings },
    ],
  },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { admin, logout } = useAdminAuth()
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/admin/login")
  }

  if (!admin) {
    return null
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="hover:opacity-80 transition-opacity">
              <ZaminerLogo asDiv />
            </Link>
            <div className="hidden md:flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-red-400">ADMIN PANEL</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{admin.username}</p>
              <p className="text-xs text-muted-foreground capitalize">{admin.role.replace("_", " ")}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
              {admin.username.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-card/30 min-h-screen border-r border-border">
          <div className="p-6">
            {/* Admin Info */}
            <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-red-400" />
                <div>
                  <p className="text-sm font-medium text-red-400">Admin Access</p>
                  <p className="text-xs text-muted-foreground">
                    Last login: {new Date(admin.lastLogin).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-6">
              {navigationItems.map((section) => (
                <div key={section.title}>
                  <h4 className="text-sm font-semibold text-primary mb-3 border-l-2 border-primary pl-2">
                    {section.title}
                  </h4>
                  <ul className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href
                      return (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                              isActive
                                ? "bg-primary/10 text-primary border-l-2 border-primary"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span className="text-sm">{item.name}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </nav>

            {/* Logout Button */}
            <div className="mt-8 pt-6 border-t border-border">
              <Button onClick={handleLogout} variant="destructive" className="w-full">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-background/50">{children}</main>
      </div>
    </div>
  )
}
