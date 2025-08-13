"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Database,
  Search,
  Filter,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  ExternalLink,
} from "lucide-react"
import { useState } from "react"

// Mock deposit data
const mockDeposits = [
  {
    id: "DEP001",
    userId: "user_123",
    username: "cryptoking",
    amount: 5000.0,
    currency: "USDT",
    network: "ERC20",
    txHash: "0x1234567890abcdef1234567890abcdef12345678",
    status: "completed",
    confirmations: 12,
    requiredConfirmations: 12,
    depositDate: "2024-01-20T10:30:00Z",
    creditedDate: "2024-01-20T10:45:00Z",
  },
  {
    id: "DEP002",
    userId: "user_789",
    username: "miner_pro",
    amount: 1200.0,
    currency: "ETH",
    network: "Ethereum",
    txHash: "0x5678901234abcdef5678901234abcdef56789012",
    status: "pending",
    confirmations: 8,
    requiredConfirmations: 12,
    depositDate: "2024-01-20T08:45:00Z",
    creditedDate: null,
  },
  {
    id: "DEP003",
    userId: "user_654",
    username: "diamond_hands",
    amount: 10000.0,
    currency: "USDT",
    network: "ERC20",
    txHash: "0x9abcdef123456789abcdef123456789abcdef12",
    status: "processing",
    confirmations: 3,
    requiredConfirmations: 12,
    depositDate: "2024-01-20T06:10:00Z",
    creditedDate: null,
  },
  {
    id: "DEP004",
    userId: "user_987",
    username: "btc_holder",
    amount: 25000.0,
    currency: "BTC",
    network: "Bitcoin",
    txHash: "0xdef123456789abcdef123456789abcdef123456",
    status: "failed",
    confirmations: 0,
    requiredConfirmations: 6,
    depositDate: "2024-01-19T22:15:00Z",
    creditedDate: null,
  },
]

const depositStats = [
  {
    title: "Total Deposits (24h)",
    value: "$623,450",
    change: "+8.2%",
    icon: TrendingUp,
  },
  {
    title: "Completed Deposits",
    value: "156",
    change: "+12.5%",
    icon: CheckCircle,
  },
  {
    title: "Pending Deposits",
    value: "23",
    change: "+5.1%",
    icon: Clock,
  },
  {
    title: "Failed Deposits",
    value: "4",
    change: "-2.3%",
    icon: AlertTriangle,
  },
]

export default function AdminDepositsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredDeposits = mockDeposits.filter((deposit) => {
    const matchesSearch =
      deposit.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deposit.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deposit.txHash.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || deposit.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Pending</Badge>
      case "processing":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Processing</Badge>
      case "failed":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getConfirmationStatus = (confirmations: number, required: number) => {
    const percentage = (confirmations / required) * 100
    if (percentage >= 100) {
      return <span className="text-green-400">✓ Confirmed</span>
    }
    return (
      <span className="text-yellow-400">
        {confirmations}/{required} confirmations
      </span>
    )
  }

  return (
    <AdminProtectedRoute requiredPermission="transactions.view">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Deposit Management</h1>
              <p className="text-muted-foreground">Monitor and track all user deposits</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <Database className="w-4 h-4 mr-2" />
              Export Deposits
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {depositStats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.title} className="gradient-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <p className="text-xs text-green-400">{stat.change} from yesterday</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Filters and Search */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">All Deposits</CardTitle>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search deposits..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Status: {statusFilter === "all" ? "All" : statusFilter}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setStatusFilter("all")}>All</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("completed")}>Completed</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("pending")}>Pending</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("processing")}>Processing</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("failed")}>Failed</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Deposit ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Currency/Network</TableHead>
                    <TableHead>Transaction Hash</TableHead>
                    <TableHead>Confirmations</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDeposits.map((deposit) => (
                    <TableRow key={deposit.id}>
                      <TableCell className="font-mono text-sm">{deposit.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{deposit.username}</div>
                          <div className="text-sm text-muted-foreground">{deposit.userId}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">${deposit.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{deposit.currency}</div>
                          <div className="text-sm text-muted-foreground">{deposit.network}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-muted/20 px-2 py-1 rounded">
                            {deposit.txHash.slice(0, 10)}...{deposit.txHash.slice(-6)}
                          </code>
                          <Button size="sm" variant="ghost">
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {getConfirmationStatus(deposit.confirmations, deposit.requiredConfirmations)}
                      </TableCell>
                      <TableCell>{getStatusBadge(deposit.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(deposit.depositDate).toLocaleDateString()}
                          <div className="text-xs text-muted-foreground">
                            {new Date(deposit.depositDate).toLocaleTimeString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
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
