"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ArrowUpRight, Search, Filter, Clock, CheckCircle, XCircle, AlertTriangle, Eye, Copy } from "lucide-react"
import { useState } from "react"
import { AdminViewModal } from "@/components/admin-view-modal"
import { AdminDeleteModal } from "@/components/admin-delete-modal"

// Mock withdrawal data
const mockWithdrawals = [
  {
    id: "WD001",
    userId: "user_456",
    username: "golddigger",
    amount: 2500.0,
    currency: "BTC",
    network: "Bitcoin",
    address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    status: "pending",
    requestDate: "2024-01-20T09:15:00Z",
    processedDate: null,
    fee: 0.0005,
    adminNotes: "",
  },
  {
    id: "WD002",
    userId: "user_321",
    username: "trader_joe",
    amount: 750.0,
    currency: "USDT",
    network: "TRC20",
    address: "TQn9Y2khEsLMWtWdY2weiQqtYx4d5yk6cy",
    status: "approved",
    requestDate: "2024-01-20T07:20:00Z",
    processedDate: "2024-01-20T08:30:00Z",
    fee: 1.0,
    adminNotes: "Verified and approved",
  },
  {
    id: "WD003",
    userId: "user_789",
    username: "crypto_whale",
    amount: 15000.0,
    currency: "ETH",
    network: "Ethereum",
    address: "0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4",
    status: "under_review",
    requestDate: "2024-01-20T06:45:00Z",
    processedDate: null,
    fee: 0.01,
    adminNotes: "Large amount - requires additional verification",
  },
  {
    id: "WD004",
    userId: "user_654",
    username: "quick_trader",
    amount: 500.0,
    currency: "USDT",
    network: "ERC20",
    address: "0x8ba1f109551bD432803012645Hac136c22C501",
    status: "rejected",
    requestDate: "2024-01-19T15:30:00Z",
    processedDate: "2024-01-19T16:45:00Z",
    fee: 2.5,
    adminNotes: "Insufficient verification documents",
  },
]

const withdrawalStats = [
  {
    title: "Pending Withdrawals",
    value: "23",
    amount: "$184,293",
    icon: Clock,
    color: "yellow",
  },
  {
    title: "Approved Today",
    value: "15",
    amount: "$67,450",
    icon: CheckCircle,
    color: "green",
  },
  {
    title: "Under Review",
    value: "8",
    amount: "$125,000",
    icon: AlertTriangle,
    color: "orange",
  },
  {
    title: "Rejected Today",
    value: "3",
    amount: "$12,500",
    icon: XCircle,
    color: "red",
  },
]

export default function AdminWithdrawalsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<any>(null)

  const filteredWithdrawals = mockWithdrawals.filter((withdrawal) => {
    const matchesSearch =
      withdrawal.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      withdrawal.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || withdrawal.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Pending</Badge>
      case "approved":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Approved</Badge>
      case "under_review":
        return <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">Under Review</Badge>
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Rejected</Badge>
      case "completed":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleViewWithdrawal = (withdrawal: any) => {
    setSelectedWithdrawal(withdrawal)
    setViewModalOpen(true)
  }

  const handleDeleteWithdrawal = (withdrawal: any) => {
    setSelectedWithdrawal(withdrawal)
    setDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    console.log("Reject withdrawal:", selectedWithdrawal)
    // Implement actual reject logic here
  }

  return (
    <AdminProtectedRoute requiredPermission="transactions.manage">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Withdrawal Management</h1>
              <p className="text-muted-foreground">Review and process user withdrawal requests</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Process All Approved
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {withdrawalStats.map((stat) => {
              const Icon = stat.icon
              const colorClasses = {
                yellow: "text-yellow-400",
                green: "text-green-400",
                orange: "text-orange-400",
                red: "text-red-400",
              }
              return (
                <Card key={stat.title} className="gradient-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className={`h-4 w-4 ${colorClasses[stat.color as keyof typeof colorClasses]}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.amount}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Filters and Search */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">Withdrawal Requests</CardTitle>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search withdrawals..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Status: {statusFilter === "all" ? "All" : statusFilter.replace("_", " ")}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setStatusFilter("all")}>All</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("pending")}>Pending</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("under_review")}>Under Review</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("approved")}>Approved</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("rejected")}>Rejected</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("completed")}>Completed</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Currency/Network</TableHead>
                    <TableHead>Withdrawal Address</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Request Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWithdrawals.map((withdrawal) => (
                    <TableRow key={withdrawal.id}>
                      <TableCell className="font-mono text-sm">{withdrawal.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{withdrawal.username}</div>
                          <div className="text-sm text-muted-foreground">{withdrawal.userId}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        ${withdrawal.amount.toLocaleString()}
                        <div className="text-xs text-muted-foreground">Fee: ${withdrawal.fee}</div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{withdrawal.currency}</div>
                          <div className="text-sm text-muted-foreground">{withdrawal.network}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-muted/20 px-2 py-1 rounded">
                            {withdrawal.address.slice(0, 10)}...{withdrawal.address.slice(-6)}
                          </code>
                          <Button size="sm" variant="ghost" onClick={() => copyToClipboard(withdrawal.address)}>
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(withdrawal.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(withdrawal.requestDate).toLocaleDateString()}
                          <div className="text-xs text-muted-foreground">
                            {new Date(withdrawal.requestDate).toLocaleTimeString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleViewWithdrawal(withdrawal)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          {withdrawal.status === "pending" && (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteWithdrawal(withdrawal)}
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Modals */}
          <AdminViewModal
            isOpen={viewModalOpen}
            onClose={() => setViewModalOpen(false)}
            data={selectedWithdrawal}
            type="withdrawal"
          />

          <AdminDeleteModal
            isOpen={deleteModalOpen}
            onClose={() => setDeleteModalOpen(false)}
            onConfirm={handleConfirmDelete}
            data={selectedWithdrawal}
            type="withdrawal"
          />
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
