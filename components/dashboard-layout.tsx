"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { ZaminerLogo } from "@/components/zaminer-logo"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  CreditCard,
  ArrowUpRight,
  Users,
  ShoppingCart,
  Receipt,
  Wallet,
  Lock,
  KeyRound,
  FileText,
  Shield,
  LogOut,
  Globe,
} from "lucide-react"

const navigationItems = [
  {
    title: "Common functions",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Recharge", href: "/dashboard/recharge", icon: CreditCard },
      { name: "Withdraw", href: "/dashboard/withdraw", icon: ArrowUpRight },
      { name: "Team", href: "/dashboard/team", icon: Users },
      { name: "My order", href: "/dashboard/orders", icon: ShoppingCart },
      { name: "Transaction", href: "/dashboard/transactions", icon: Receipt },
    ],
  },
  {
    title: "Settings",
    items: [
      { name: "Wallet settings", href: "/dashboard/wallet-settings", icon: Wallet },
      { name: "Password", href: "/dashboard/password", icon: Lock },
      { name: "Payment password", href: "/dashboard/payment-password", icon: KeyRound },
    ],
  },
  {
    title: "Policy terms",
    items: [
      { name: "Privacy and Policy", href: "/dashboard/privacy", icon: Shield },
      { name: "Terms of Service", href: "/dashboard/terms", icon: FileText },
    ],
  },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-8">
            <Link href="/">
              <ZaminerLogo />
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/contracts" className="text-gray-300 hover:text-white transition-colors">
                Contracts
              </Link>
              <Link href="/affiliate" className="text-gray-300 hover:text-white transition-colors">
                Affiliate
              </Link>
              <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/vip" className="text-gray-300 hover:text-white transition-colors">
                VIP CLUB
              </Link>
              <Link href="/faqs" className="text-gray-300 hover:text-white transition-colors">
                FAQs
              </Link>
              <Link href="/tutorial" className="text-gray-300 hover:text-white transition-colors">
                Tutorial
              </Link>
              <Link href="/app" className="text-gray-300 hover:text-white transition-colors">
                APP
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Globe className="w-4 h-4" />
            </Button>
            <Button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold">
              Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900/50 min-h-screen border-r border-gray-800">
          <div className="p-6">
            {/* User Profile */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-semibold text-white">{user.username}</h3>
                <p className="text-sm text-gray-400">{user.email}</p>
                <p className="text-xs text-yellow-400">VIP.{user.vipLevel}</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-6">
              {navigationItems.map((section) => (
                <div key={section.title}>
                  <h4 className="text-sm font-semibold text-yellow-400 mb-3 border-l-2 border-yellow-400 pl-2">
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
                                ? "bg-yellow-400/10 text-yellow-400 border-l-2 border-yellow-400"
                                : "text-gray-300 hover:text-white hover:bg-gray-800/50"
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
            <div className="mt-8 pt-6 border-t border-gray-800">
              <Button
                onClick={handleLogout}
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Log out
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
