"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Users, Search, Filter, MoreHorizontal, UserCheck, UserX, Shield, Eye, Edit, Trash2 } from "lucide-react"
import { useState } from "react"
import { AdminViewModal } from "@/components/admin-view-modal"
import { AdminDeleteModal } from "@/components/admin-delete-modal"

// Mock user data
const mockUsers = [
  {
    id: "1",
    username: "engrdexter",
    email: "ngrovia@gmail.com",
    vipLevel: 0,
    balance: 0.0,
    totalDeposit: 0.0,
    totalWithdraw: 0.0,
    status: "active",
    joinDate: "2024-01-15",
    lastLogin: "2024-01-20",
    country: "Nigeria",
  },
  {
    id: "2",
    username: "cryptoking",
    email: "king@crypto.com",
    vipLevel: 3,
    balance: 15420.5,
    totalDeposit: 25000.0,
    totalWithdraw: 9579.5,
    status: "active",
    joinDate: "2023-12-10",
    lastLogin: "2024-01-20",
    country: "United States",
  },
  {
    id: "3",
    username: "miner_pro",
    email: "pro@mining.com",
    vipLevel: 1,
    balance: 2340.75,
    totalDeposit: 5000.0,
    totalWithdraw: 2659.25,
    status: "suspended",
    joinDate: "2024-01-05",
    lastLogin: "2024-01-18",
    country: "Canada",
  },
  {
    id: "4",
    username: "golddigger",
    email: "gold@digger.com",
    vipLevel: 5,
    balance: 45230.8,
    totalDeposit: 75000.0,
    totalWithdraw: 29769.2,
    status: "active",
    joinDate: "2023-11-20",
    lastLogin: "2024-01-20",
    country: "United Kingdom",
  },
  {
    id: "5",
    username: "newbie123",
    email: "newbie@test.com",
    vipLevel: 0,
    balance: 100.0,
    totalDeposit: 0.0,
    totalWithdraw: 0.0,
    status: "pending",
    joinDate: "2024-01-20",
    lastLogin: "2024-01-20",
    country: "Australia",
  },
]

const userStats = [
  {
    title: "Total Users",
    value: "12,847",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Active Users",
    value: "11,203",
    change: "+8.2%",
    icon: UserCheck,
  },
  {
    title: "Suspended Users",
    value: "1,644",
    change: "-2.1%",
    icon: UserX,
  },
  {
    title: "VIP Users",
    value: "3,421",
    change: "+15.3%",
    icon: Shield,
  },
]

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [deleteAction, setDeleteAction] = useState<"suspend" | "delete">("suspend")

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Active</Badge>
      case "suspended":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Suspended</Badge>
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getVipBadge = (level: number) => {
    if (level === 0) {
      return <Badge variant="outline">Regular</Badge>
    }
    return (
      <Badge className="bg-gradient-to-r from-yellow-400/10 to-orange-500/10 text-yellow-400 border-yellow-500/20">
        VIP {level}
      </Badge>
    )
  }

  const handleViewUser = (user: any) => {
    setSelectedUser(user)
    setViewModalOpen(true)
  }

  const handleDeleteUser = (user: any, action: "suspend" | "delete" = "suspend") => {
    setSelectedUser(user)
    setDeleteAction(action)
    setDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    console.log(`${deleteAction} user:`, selectedUser)
    // Implement actual delete/suspend logic here
  }

  return (
    <AdminProtectedRoute requiredPermission="users.view">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">User Management</h1>
              <p className="text-muted-foreground">Manage and monitor all platform users</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <Users className="w-4 h-4 mr-2" />
              Export Users
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userStats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.title} className="gradient-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <p className="text-xs text-green-400">{stat.change} from last month</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Filters and Search */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">All Users</CardTitle>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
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
                      <DropdownMenuItem onClick={() => setStatusFilter("suspended")}>Suspended</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setStatusFilter("pending")}>Pending</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>VIP Level</TableHead>
                    <TableHead>Balance</TableHead>
                    <TableHead>Total Deposit</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{user.username}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getVipBadge(user.vipLevel)}</TableCell>
                      <TableCell className="font-medium">${user.balance.toFixed(2)}</TableCell>
                      <TableCell className="font-medium">${user.totalDeposit.toFixed(2)}</TableCell>
                      <TableCell>{getStatusBadge(user.status)}</TableCell>
                      <TableCell>{new Date(user.joinDate).toLocaleDateString()}</TableCell>
                      <TableCell>{user.country}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => handleViewUser(user)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit User
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Shield className="w-4 h-4 mr-2" />
                              Manage VIP
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-400"
                              onClick={() => handleDeleteUser(user, "suspend")}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Suspend User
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

          {/* Modals */}
          <AdminViewModal
            isOpen={viewModalOpen}
            onClose={() => setViewModalOpen(false)}
            data={selectedUser}
            type="user"
          />

          <AdminDeleteModal
            isOpen={deleteModalOpen}
            onClose={() => setDeleteModalOpen(false)}
            onConfirm={handleConfirmDelete}
            data={selectedUser}
            type="user"
            action={deleteAction}
          />
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
