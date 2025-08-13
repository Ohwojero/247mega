"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, Crown, Star, TrendingUp, Edit } from "lucide-react"

const vipUsers = [
  {
    id: "1",
    username: "golddigger",
    email: "gold@digger.com",
    vipLevel: 5,
    totalDeposit: 75000.0,
    monthlyEarnings: 4250.0,
    joinDate: "2023-11-20",
    benefits: ["5% bonus", "Priority support", "Exclusive contracts"],
  },
  {
    id: "2",
    username: "cryptoking",
    email: "king@crypto.com",
    vipLevel: 3,
    totalDeposit: 25000.0,
    monthlyEarnings: 1875.0,
    joinDate: "2023-12-10",
    benefits: ["3% bonus", "Priority support"],
  },
  {
    id: "3",
    username: "diamond_hands",
    email: "diamond@hands.com",
    vipLevel: 7,
    totalDeposit: 150000.0,
    monthlyEarnings: 9750.0,
    joinDate: "2023-10-05",
    benefits: ["7% bonus", "VIP support", "Exclusive contracts", "Personal manager"],
  },
]

const vipStats = [
  {
    title: "Total VIP Users",
    value: "3,421",
    icon: Shield,
  },
  {
    title: "VIP Revenue",
    value: "$2.4M",
    icon: TrendingUp,
  },
  {
    title: "Highest VIP Level",
    value: "10",
    icon: Crown,
  },
  {
    title: "Average VIP Level",
    value: "3.2",
    icon: Star,
  },
]

export default function VipManagementPage() {
  const getVipBadge = (level: number) => {
    const colors = {
      1: "bg-gray-500/10 text-gray-400 border-gray-500/20",
      2: "bg-green-500/10 text-green-400 border-green-500/20",
      3: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      4: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      5: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      6: "bg-orange-500/10 text-orange-400 border-orange-500/20",
      7: "bg-red-500/10 text-red-400 border-red-500/20",
      8: "bg-pink-500/10 text-pink-400 border-pink-500/20",
      9: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      10: "bg-gradient-to-r from-yellow-400/10 to-orange-500/10 text-yellow-400 border-yellow-500/20",
    }

    return <Badge className={colors[level as keyof typeof colors] || colors[1]}>VIP {level}</Badge>
  }

  return (
    <AdminProtectedRoute requiredPermission="users.edit">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">VIP Management</h1>
              <p className="text-muted-foreground">Manage VIP users and their benefits</p>
            </div>
            <Button className="gradient-primary text-black font-semibold">
              <Crown className="w-4 h-4 mr-2" />
              VIP Settings
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {vipStats.map((stat) => {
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

          {/* VIP Users */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">VIP Users</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>VIP Level</TableHead>
                    <TableHead>Total Deposit</TableHead>
                    <TableHead>Monthly Earnings</TableHead>
                    <TableHead>Benefits</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vipUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{user.username}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getVipBadge(user.vipLevel)}</TableCell>
                      <TableCell className="font-medium">${user.totalDeposit.toLocaleString()}</TableCell>
                      <TableCell className="font-medium text-green-400">
                        ${user.monthlyEarnings.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {user.benefits.slice(0, 2).map((benefit, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {benefit}
                            </Badge>
                          ))}
                          {user.benefits.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{user.benefits.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4 mr-2" />
                          Manage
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
