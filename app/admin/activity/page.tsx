"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Activity, Search, Filter, User, CreditCard, Settings, Shield, AlertTriangle, CheckCircle } from "lucide-react"
import { useState } from "react"

// Mock activity data
const mockActivities = [
  {
    id: "ACT001",
    type: "user_login",
    user: "cryptoking",
    action: "User logged in",
    details: "IP: 192.168.1.100, Location: New York, US",
    timestamp: "2024-01-20T10:30:00Z",
    severity: "info",
  },
  {
    id: "ACT002",
    type: "withdrawal_request",
    user: "golddigger",
    action: "Withdrawal request submitted",
    details: "Amount: $2,500 BTC, Address: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    timestamp: "2024-01-20T10:25:00Z",
    severity: "warning",
  },
  {
    id: "ACT003",
    type: "admin_action",
    user: "admin",
    action: "User account suspended",
    details: "Suspended user: suspicious_user, Reason: Multiple failed login attempts",
    timestamp: "2024-01-20T10:20:00Z",
    severity: "high",
  },
  {
    id: "ACT004",
    type: "deposit_completed",
    user: "diamond_hands",
    action: "Deposit confirmed",
    details: "Amount: $10,000 USDT, TxHash: 0x1234...abcd",
    timestamp: "2024-01-20T10:15:00Z",
    severity: "info",
  },
  {
    id: "ACT005",
    type: "contract_purchase",
    user: "miner_pro",
    action: "Mining contract purchased",
    details: "Plan: Premium Mining Contract, Duration: 12 months, Amount: $5,000",
    timestamp: "2024-01-20T10:10:00Z",
    severity: "info",
  },
  {
    id: "ACT006",
    type: "security_alert",
    user: "system",
    action: "Multiple failed login attempts detected",
    details: "IP: 45.123.45.67, Attempts: 5, User: test_user",
    timestamp: "2024-01-20T10:05:00Z",
    severity: "high",
  },
  {
    id: "ACT007",
    type: "vip_upgrade",
    user: "crypto_whale",
    action: "VIP level upgraded",
    details: "Upgraded from VIP 5 to VIP 6, Total deposits: $75,000",
    timestamp: "2024-01-20T10:00:00Z",
    severity: "info",
  },
]

const activityStats = [
  {
    title: "Total Activities (24h)",
    value: "1,247",
    icon: Activity,
  },
  {
    title: "Security Alerts",
    value: "23",
    icon: AlertTriangle,
  },
  {
    title: "User Actions",
    value: "892",
    icon: User,
  },
  {
    title: "System Events",
    value: "332",
    icon: Settings,
  },
]

export default function AdminActivityPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [severityFilter, setSeverityFilter] = useState("all")

  const filteredActivities = mockActivities.filter((activity) => {
    const matchesSearch =
      activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || activity.type === typeFilter
    const matchesSeverity = severityFilter === "all" || activity.severity === severityFilter
    return matchesSearch && matchesType && matchesSeverity
  })

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "info":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Info</Badge>
      case "warning":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Warning</Badge>
      case "high":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">High</Badge>
      default:
        return <Badge variant="secondary">{severity}</Badge>
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "user_login":
        return <User className="w-4 h-4 text-blue-400" />
      case "withdrawal_request":
      case "deposit_completed":
      case "contract_purchase":
        return <CreditCard className="w-4 h-4 text-green-400" />
      case "admin_action":
        return <Shield className="w-4 h-4 text-purple-400" />
      case "security_alert":
        return <AlertTriangle className="w-4 h-4 text-red-400" />
      case "vip_upgrade":
        return <CheckCircle className="w-4 h-4 text-yellow-400" />
      default:
        return <Activity className="w-4 h-4 text-gray-400" />
    }
  }

  return (
    <AdminProtectedRoute requiredPermission="analytics.view">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Activity Log</h1>
              <p className="text-muted-foreground">Monitor all platform activities and system events</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <Activity className="w-4 h-4 mr-2" />
              Export Log
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activityStats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.title} className="gradient-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Activity Log */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">Recent Activities</CardTitle>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search activities..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Type: {typeFilter === "all" ? "All" : typeFilter.replace("_", " ")}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setTypeFilter("all")}>All</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTypeFilter("user_login")}>User Login</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTypeFilter("withdrawal_request")}>
                        Withdrawal Request
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTypeFilter("deposit_completed")}>
                        Deposit Completed
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTypeFilter("admin_action")}>Admin Action</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTypeFilter("security_alert")}>
                        Security Alert
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Severity: {severityFilter === "all" ? "All" : severityFilter}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setSeverityFilter("all")}>All</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSeverityFilter("info")}>Info</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSeverityFilter("warning")}>Warning</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSeverityFilter("high")}>High</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredActivities.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(activity.type)}
                          <span className="text-sm capitalize">{activity.type.replace("_", " ")}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-foreground">{activity.user}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-foreground">{activity.action}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-muted-foreground max-w-md truncate">{activity.details}</div>
                      </TableCell>
                      <TableCell>{getSeverityBadge(activity.severity)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(activity.timestamp).toLocaleDateString()}
                          <div className="text-xs text-muted-foreground">
                            {new Date(activity.timestamp).toLocaleTimeString()}
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
