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
  ShoppingCart,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Play,
  Pause,
  MoreHorizontal,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react"
import { useState } from "react"

// Mock contract data
const mockContracts = [
  {
    id: "CONTRACT_001",
    name: "Basic Mining Plan",
    type: "basic",
    price: 500,
    duration: 30,
    dailyReturn: 2.5,
    totalReturn: 75,
    minInvestment: 100,
    maxInvestment: 5000,
    status: "active",
    totalSold: 1247,
    revenue: 623500,
    createdDate: "2023-12-01",
    description: "Entry-level mining contract with stable returns",
  },
  {
    id: "CONTRACT_002",
    name: "Standard Mining Plan",
    type: "standard",
    price: 1500,
    duration: 60,
    dailyReturn: 3.2,
    totalReturn: 192,
    minInvestment: 500,
    maxInvestment: 15000,
    status: "active",
    totalSold: 892,
    revenue: 1338000,
    createdDate: "2023-12-01",
    description: "Popular mining contract with enhanced returns",
  },
  {
    id: "CONTRACT_003",
    name: "Premium Mining Plan",
    type: "premium",
    price: 5000,
    duration: 90,
    dailyReturn: 4.1,
    totalReturn: 369,
    minInvestment: 2000,
    maxInvestment: 50000,
    status: "active",
    totalSold: 456,
    revenue: 2280000,
    createdDate: "2023-12-01",
    description: "High-yield mining contract for serious investors",
  },
  {
    id: "CONTRACT_004",
    name: "VIP Mining Plan",
    type: "vip",
    price: 15000,
    duration: 180,
    dailyReturn: 5.5,
    totalReturn: 990,
    minInvestment: 10000,
    maxInvestment: 100000,
    status: "paused",
    totalSold: 123,
    revenue: 1845000,
    createdDate: "2023-12-01",
    description: "Exclusive mining contract with maximum returns",
  },
  {
    id: "CONTRACT_005",
    name: "Enterprise Mining Plan",
    type: "enterprise",
    price: 50000,
    duration: 365,
    dailyReturn: 7.2,
    totalReturn: 2628,
    minInvestment: 25000,
    maxInvestment: 500000,
    status: "draft",
    totalSold: 0,
    revenue: 0,
    createdDate: "2024-01-15",
    description: "Corporate-level mining contract for large investments",
  },
]

// Mock order data
const mockOrders = [
  {
    id: "ORD001",
    contractId: "CONTRACT_002",
    contractName: "Standard Mining Plan",
    userId: "user_123",
    username: "cryptoking",
    amount: 5000,
    status: "active",
    startDate: "2024-01-15",
    endDate: "2024-03-15",
    dailyEarnings: 160,
    totalEarned: 800,
    progress: 16,
  },
  {
    id: "ORD002",
    contractId: "CONTRACT_003",
    contractName: "Premium Mining Plan",
    userId: "user_456",
    username: "golddigger",
    amount: 15000,
    status: "active",
    startDate: "2024-01-10",
    endDate: "2024-04-10",
    dailyEarnings: 615,
    totalEarned: 6150,
    progress: 33,
  },
  {
    id: "ORD003",
    contractId: "CONTRACT_001",
    contractName: "Basic Mining Plan",
    userId: "user_789",
    username: "miner_pro",
    amount: 1000,
    status: "completed",
    startDate: "2023-12-20",
    endDate: "2024-01-19",
    dailyEarnings: 25,
    totalEarned: 750,
    progress: 100,
  },
  {
    id: "ORD004",
    contractId: "CONTRACT_004",
    contractName: "VIP Mining Plan",
    userId: "user_321",
    username: "diamond_hands",
    amount: 25000,
    status: "paused",
    startDate: "2024-01-01",
    endDate: "2024-06-29",
    dailyEarnings: 1375,
    totalEarned: 27500,
    progress: 11,
  },
]

const contractStats = [
  {
    title: "Total Contracts",
    value: "5",
    change: "+1 this month",
    icon: ShoppingCart,
  },
  {
    title: "Active Orders",
    value: "2,718",
    change: "+12.5%",
    icon: TrendingUp,
  },
  {
    title: "Total Revenue",
    value: "$6.1M",
    change: "+8.2%",
    icon: CheckCircle,
  },
  {
    title: "Completion Rate",
    value: "94.2%",
    change: "+2.1%",
    icon: Clock,
  },
]

export default function AdminContractsPage() {
  const [activeTab, setActiveTab] = useState("contracts")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredContracts = mockContracts.filter((contract) => {
    const matchesSearch = contract.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || contract.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch =
      order.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.contractName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Active</Badge>
      case "paused":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Paused</Badge>
      case "completed":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Completed</Badge>
      case "draft":
        return <Badge className="bg-gray-500/10 text-gray-400 border-gray-500/20">Draft</Badge>
      case "cancelled":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Cancelled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    const colors = {
      basic: "bg-gray-500/10 text-gray-400 border-gray-500/20",
      standard: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      premium: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      vip: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      enterprise: "bg-red-500/10 text-red-400 border-red-500/20",
    }
    return (
      <Badge className={colors[type as keyof typeof colors] || colors.basic}>
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </Badge>
    )
  }

  return (
    <AdminProtectedRoute requiredPermission="contracts.view">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Contract & Order Management</h1>
              <p className="text-muted-foreground">Manage mining contracts and monitor user orders</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              Create Contract
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contractStats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.title} className="gradient-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <p className="text-xs text-green-400">{stat.change}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-4 border-b border-border">
            <Button
              variant={activeTab === "contracts" ? "default" : "ghost"}
              onClick={() => setActiveTab("contracts")}
              className="rounded-b-none"
            >
              Mining Contracts
            </Button>
            <Button
              variant={activeTab === "orders" ? "default" : "ghost"}
              onClick={() => setActiveTab("orders")}
              className="rounded-b-none"
            >
              User Orders
            </Button>
          </div>

          {/* Contracts Tab */}
          {activeTab === "contracts" && (
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Mining Contracts</CardTitle>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search contracts..."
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
                        <DropdownMenuItem onClick={() => setStatusFilter("active")}>Active</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter("paused")}>Paused</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter("draft")}>Draft</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Contract</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Daily Return</TableHead>
                      <TableHead>Total Sold</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredContracts.map((contract) => (
                      <TableRow key={contract.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium text-foreground">{contract.name}</div>
                            <div className="text-sm text-muted-foreground">{contract.id}</div>
                          </div>
                        </TableCell>
                        <TableCell>{getTypeBadge(contract.type)}</TableCell>
                        <TableCell className="font-medium">${contract.price.toLocaleString()}</TableCell>
                        <TableCell>{contract.duration} days</TableCell>
                        <TableCell className="text-green-400">{contract.dailyReturn}%</TableCell>
                        <TableCell>{contract.totalSold.toLocaleString()}</TableCell>
                        <TableCell className="font-medium">${contract.revenue.toLocaleString()}</TableCell>
                        <TableCell>{getStatusBadge(contract.status)}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Contract
                              </DropdownMenuItem>
                              {contract.status === "active" ? (
                                <DropdownMenuItem>
                                  <Pause className="w-4 h-4 mr-2" />
                                  Pause Contract
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem>
                                  <Play className="w-4 h-4 mr-2" />
                                  Activate Contract
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem className="text-red-400">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Contract
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">User Orders</CardTitle>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search orders..."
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
                        <DropdownMenuItem onClick={() => setStatusFilter("active")}>Active</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter("completed")}>Completed</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter("paused")}>Paused</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Contract</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Daily Earnings</TableHead>
                      <TableHead>Total Earned</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-sm">{order.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-foreground">{order.username}</div>
                            <div className="text-sm text-muted-foreground">{order.userId}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-foreground">{order.contractName}</div>
                        </TableCell>
                        <TableCell className="font-medium">${order.amount.toLocaleString()}</TableCell>
                        <TableCell className="text-green-400">${order.dailyEarnings}</TableCell>
                        <TableCell className="font-medium">${order.totalEarned.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-20 bg-muted/20 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
                                style={{ width: `${order.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-muted-foreground">{order.progress}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              {order.status === "active" && (
                                <DropdownMenuItem>
                                  <Pause className="w-4 h-4 mr-2" />
                                  Pause Order
                                </DropdownMenuItem>
                              )}
                              {order.status === "paused" && (
                                <DropdownMenuItem>
                                  <Play className="w-4 h-4 mr-2" />
                                  Resume Order
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
