"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { TrendingUp, Users, DollarSign, Activity, Globe, Download } from "lucide-react"
import { useState } from "react"

// Mock analytics data
const revenueData = [
  { month: "Jan", revenue: 45000, deposits: 32000, withdrawals: 13000 },
  { month: "Feb", revenue: 52000, deposits: 38000, withdrawals: 14000 },
  { month: "Mar", revenue: 48000, deposits: 35000, withdrawals: 13000 },
  { month: "Apr", revenue: 61000, deposits: 45000, withdrawals: 16000 },
  { month: "May", revenue: 55000, deposits: 41000, withdrawals: 14000 },
  { month: "Jun", revenue: 67000, deposits: 50000, withdrawals: 17000 },
  { month: "Jul", revenue: 72000, deposits: 54000, withdrawals: 18000 },
  { month: "Aug", revenue: 69000, deposits: 52000, withdrawals: 17000 },
  { month: "Sep", revenue: 78000, deposits: 58000, withdrawals: 20000 },
  { month: "Oct", revenue: 82000, deposits: 62000, withdrawals: 20000 },
  { month: "Nov", revenue: 89000, deposits: 67000, withdrawals: 22000 },
  { month: "Dec", revenue: 95000, deposits: 72000, withdrawals: 23000 },
]

const userGrowthData = [
  { month: "Jan", users: 8500, active: 7200 },
  { month: "Feb", users: 9200, active: 7800 },
  { month: "Mar", users: 9800, active: 8300 },
  { month: "Apr", users: 10500, active: 8900 },
  { month: "May", users: 11200, active: 9500 },
  { month: "Jun", users: 11800, active: 10100 },
  { month: "Jul", users: 12400, active: 10600 },
  { month: "Aug", users: 13100, active: 11200 },
  { month: "Sep", users: 13700, active: 11700 },
  { month: "Oct", users: 14300, active: 12200 },
  { month: "Nov", users: 14900, active: 12700 },
  { month: "Dec", users: 15600, active: 13300 },
]

const contractDistribution = [
  { name: "Basic Plan", value: 35, color: "#8884d8" },
  { name: "Standard Plan", value: 28, color: "#82ca9d" },
  { name: "Premium Plan", value: 22, color: "#ffc658" },
  { name: "VIP Plan", value: 15, color: "#ff7300" },
]

const geographicData = [
  { country: "United States", users: 3420, percentage: 22.1 },
  { country: "United Kingdom", users: 2890, percentage: 18.6 },
  { country: "Canada", users: 2340, percentage: 15.1 },
  { country: "Germany", users: 1980, percentage: 12.8 },
  { country: "Australia", users: 1560, percentage: 10.1 },
  { country: "Others", users: 3310, percentage: 21.3 },
]

const topPerformers = [
  { username: "crypto_whale", deposits: 125000, contracts: 15, vipLevel: 8 },
  { username: "diamond_hands", deposits: 98000, contracts: 12, vipLevel: 7 },
  { username: "gold_miner", deposits: 87000, contracts: 10, vipLevel: 6 },
  { username: "btc_king", deposits: 76000, contracts: 9, vipLevel: 5 },
  { username: "eth_master", deposits: 65000, contracts: 8, vipLevel: 4 },
]

const analyticsStats = [
  {
    title: "Total Revenue",
    value: "$2.4M",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    title: "Active Users",
    value: "13,247",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "+0.5%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
  {
    title: "Avg. Session Time",
    value: "24m 32s",
    change: "-2.1%",
    changeType: "negative" as const,
    icon: Activity,
  },
]

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("12m")

  const getVipBadge = (level: number) => {
    return (
      <Badge className="bg-gradient-to-r from-yellow-400/10 to-orange-500/10 text-yellow-400 border-yellow-500/20">
        VIP {level}
      </Badge>
    )
  }

  return (
    <AdminProtectedRoute requiredPermission="analytics.view">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
              <p className="text-muted-foreground">Comprehensive platform analytics and insights</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant={timeRange === "7d" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeRange("7d")}
                >
                  7D
                </Button>
                <Button
                  variant={timeRange === "30d" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeRange("30d")}
                >
                  30D
                </Button>
                <Button
                  variant={timeRange === "12m" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeRange("12m")}
                >
                  12M
                </Button>
              </div>
              <Button className="gradient-primary text-black font-semibold">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {analyticsStats.map((stat) => {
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
                      {stat.change} from last period
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Chart */}
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Revenue Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                      }}
                    />
                    <Area type="monotone" dataKey="revenue" stackId="1" stroke="#F59E0B" fill="url(#colorRevenue)" />
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* User Growth Chart */}
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">User Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                      }}
                    />
                    <Line type="monotone" dataKey="users" stroke="#10B981" strokeWidth={2} />
                    <Line type="monotone" dataKey="active" stroke="#3B82F6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Contract Distribution */}
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Contract Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={contractDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {contractDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {contractDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-sm text-foreground">{item.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Geographic Distribution */}
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Geographic Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {geographicData.map((country, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{country.country}</span>
                        <span className="text-sm text-muted-foreground">{country.percentage}%</span>
                      </div>
                      <div className="w-full bg-muted/20 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
                          style={{ width: `${country.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-muted-foreground">{country.users.toLocaleString()} users</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Top Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topPerformers.map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/10 rounded-lg">
                      <div>
                        <div className="font-medium text-foreground">{user.username}</div>
                        <div className="text-sm text-muted-foreground">{user.contracts} contracts</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground">${user.deposits.toLocaleString()}</div>
                        <div className="text-sm">{getVipBadge(user.vipLevel)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Deposits vs Withdrawals */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Deposits vs Withdrawals</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1F2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="deposits" fill="#10B981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="withdrawals" fill="#EF4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
