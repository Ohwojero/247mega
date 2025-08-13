"use client"
import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Users,
  CreditCard,
  ArrowUpRight,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react"

const statsCards = [
  {
    title: "Total Users",
    value: "12,847",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Active Contracts",
    value: "3,421",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: ShoppingCart,
  },
  {
    title: "Total Deposits",
    value: "$2,847,392",
    change: "+15.3%",
    changeType: "positive" as const,
    icon: CreditCard,
  },
  {
    title: "Pending Withdrawals",
    value: "$184,293",
    change: "-5.1%",
    changeType: "negative" as const,
    icon: ArrowUpRight,
  },
]

const recentActivities = [
  {
    id: 1,
    type: "withdrawal",
    user: "john_doe",
    amount: "$1,250.00",
    status: "pending",
    time: "2 minutes ago",
  },
  {
    id: 2,
    type: "deposit",
    user: "sarah_smith",
    amount: "$5,000.00",
    status: "completed",
    time: "15 minutes ago",
  },
  {
    id: 3,
    type: "contract",
    user: "mike_wilson",
    amount: "$2,500.00",
    status: "active",
    time: "1 hour ago",
  },
  {
    id: 4,
    type: "withdrawal",
    user: "emma_davis",
    amount: "$750.00",
    status: "completed",
    time: "2 hours ago",
  },
]

export default function AdminDashboardPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's what's happening with 247megafx today.</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <TrendingUp className="w-4 h-4 mr-2" />
              View Full Analytics
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsCards.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.title} className="gradient-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <p className={`text-xs ${stat.changeType === "positive" ? "text-green-400" : "text-red-400"}`}>
                      {stat.change} from last month
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Recent Activities */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Recent Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          {activity.status === "completed" && <CheckCircle className="w-4 h-4 text-green-400" />}
                          {activity.status === "pending" && <Clock className="w-4 h-4 text-yellow-400" />}
                          {activity.status === "active" && <TrendingUp className="w-4 h-4 text-blue-400" />}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)} - {activity.user}
                          </p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{activity.amount}</p>
                        <p
                          className={`text-xs capitalize ${
                            activity.status === "completed"
                              ? "text-green-400"
                              : activity.status === "pending"
                                ? "text-yellow-400"
                                : "text-blue-400"
                          }`}
                        >
                          {activity.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-foreground">Mining Operations</span>
                    </div>
                    <span className="text-xs text-green-400">Operational</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-foreground">Payment Gateway</span>
                    </div>
                    <span className="text-xs text-green-400">Operational</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm text-foreground">API Response Time</span>
                    </div>
                    <span className="text-xs text-yellow-400">Slow</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-foreground">Database</span>
                    </div>
                    <span className="text-xs text-green-400">Operational</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
