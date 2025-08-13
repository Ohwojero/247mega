"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AdminViewModal } from "@/components/admin-view-modal"
import { AdminDeleteModal } from "@/components/admin-delete-modal"
import {
  CreditCard,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Clock,
  Eye,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { useState } from "react"

// Mock transaction data
const mockTransactions = [
  {
    id: "TXN001",
    userId: "user_123",
    username: "cryptoking",
    type: "deposit",
    amount: 5000.0,
    currency: "USDT",
    network: "ERC20",
    status: "completed",
    timestamp: "2024-01-20T10:30:00Z",
    txHash: "0x1234...abcd",
    fee: 2.5,
  },
  {
    id: "TXN002",
    userId: "user_456",
    username: "golddigger",
    type: "withdrawal",
    amount: 2500.0,
    currency: "BTC",
    network: "Bitcoin",
    status: "pending",
    timestamp: "2024-01-20T09:15:00Z",
    txHash: null,
    fee: 0.0005,
  },
  {
    id: "TXN003",
    userId: "user_789",
    username: "miner_pro",
    type: "deposit",
    amount: 1200.0,
    currency: "ETH",
    network: "Ethereum",
    status: "completed",
    timestamp: "2024-01-20T08:45:00Z",
    txHash: "0x5678...efgh",
    fee: 0.01,
  },
  {
    id: "TXN004",
    userId: "user_321",
    username: "trader_joe",
    type: "withdrawal",
    amount: 750.0,
    currency: "USDT",
    network: "TRC20",
    status: "failed",
    timestamp: "2024-01-20T07:20:00Z",
    txHash: null,
    fee: 1.0,
  },
  {
    id: "TXN005",
    userId: "user_654",
    username: "diamond_hands",
    type: "deposit",
    amount: 10000.0,
    currency: "USDT",
    network: "ERC20",
    status: "processing",
    timestamp: "2024-01-20T06:10:00Z",
    txHash: "0x9abc...1234",
    fee: 5.0,
  },
]

const transactionStats = [
  {
    title: "Total Volume (24h)",
    value: "$847,392",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    title: "Total Deposits",
    value: "$623,450",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
  {
    title: "Total Withdrawals",
    value: "$223,942",
    change: "+15.3%",
    changeType: "positive" as const,
    icon: TrendingDown,
  },
  {
    title: "Pending Transactions",
    value: "47",
    change: "-5.1%",
    changeType: "negative" as const,
    icon: Clock,
  },
]

export default function AdminTransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null)

  const filteredTransactions = mockTransactions.filter((transaction) => {
    const matchesSearch =
      transaction.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || transaction.type === typeFilter
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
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

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "deposit":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Deposit</Badge>
      case "withdrawal":
        return <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">Withdrawal</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  const handleViewTransaction = (transaction: any) => {
    setSelectedTransaction(transaction)
    setViewModalOpen(true)
  }

  const handleDeleteTransaction = (transaction: any) => {
    setSelectedTransaction(transaction)
    setDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    console.log("Cancel transaction:", selectedTransaction)
    // Implement actual cancel logic here
  }

  return (
    <AdminProtectedRoute requiredPermission="transactions.view">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Transaction Management</h1>
              <p className="text-muted-foreground">Monitor and manage all platform transactions</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <CreditCard className="w-4 h-4 mr-2" />
              Export Transactions
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {transactionStats.map((stat) => {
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
                      {stat.change} from yesterday
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Filters and Search */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">All Transactions</CardTitle>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search transactions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Type: {typeFilter === "all" ? "All" : typeFilter}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setTypeFilter("all")}>All</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTypeFilter("deposit")}>Deposits</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTypeFilter("withdrawal")}>Withdrawals</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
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
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Currency/Network</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{transaction.username}</div>
                          <div className="text-sm text-muted-foreground">{transaction.userId}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getTypeBadge(transaction.type)}</TableCell>
                      <TableCell className="font-medium">
                        ${transaction.amount.toLocaleString()}
                        {transaction.fee > 0 && (
                          <div className="text-xs text-muted-foreground">Fee: ${transaction.fee}</div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{transaction.currency}</div>
                          <div className="text-sm text-muted-foreground">{transaction.network}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(transaction.timestamp).toLocaleDateString()}
                          <div className="text-xs text-muted-foreground">
                            {new Date(transaction.timestamp).toLocaleTimeString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleViewTransaction(transaction)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          {transaction.status === "pending" && (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteTransaction(transaction)}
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
            data={selectedTransaction}
            type="transaction"
          />

          <AdminDeleteModal
            isOpen={deleteModalOpen}
            onClose={() => setDeleteModalOpen(false)}
            onConfirm={handleConfirmDelete}
            data={selectedTransaction}
            type="transaction"
          />
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
