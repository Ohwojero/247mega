"use client"

import { useAuth } from "@/contexts/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, DollarSign, TrendingUp, Clock } from "lucide-react"

// Mock order data
const mockOrders = [
  {
    id: "ORD-001",
    contractName: "Bitcoin Mining Pro",
    amount: 1000,
    dailyReturn: 15.5,
    totalReturn: 1550,
    duration: 100,
    startDate: "2025-01-10",
    endDate: "2025-04-20",
    status: "active",
    progress: 15,
    daysRemaining: 85,
  },
  {
    id: "ORD-002",
    contractName: "Ethereum Mining Standard",
    amount: 500,
    dailyReturn: 7.25,
    totalReturn: 725,
    duration: 100,
    startDate: "2025-01-05",
    endDate: "2025-04-15",
    status: "active",
    progress: 20,
    daysRemaining: 80,
  },
  {
    id: "ORD-003",
    contractName: "Litecoin Mining Basic",
    amount: 250,
    dailyReturn: 3.75,
    totalReturn: 375,
    duration: 100,
    startDate: "2024-12-01",
    endDate: "2025-03-11",
    status: "completed",
    progress: 100,
    daysRemaining: 0,
  },
]

export default function OrdersPage() {
  const { user } = useAuth()

  if (!user) {
    return null
  }

  const activeOrders = mockOrders.filter((order) => order.status === "active")
  const completedOrders = mockOrders.filter((order) => order.status === "completed")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-3">
          <ShoppingCart className="w-6 h-6 text-yellow-400" />
          <h1 className="text-2xl font-bold text-white">My Orders</h1>
        </div>

        {/* Order Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Active Orders</div>
                  <div className="text-2xl font-bold text-white">{activeOrders.length}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Completed Orders</div>
                  <div className="text-2xl font-bold text-white">{completedOrders.length}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Total Invested</div>
                  <div className="text-2xl font-bold text-white">
                    ${mockOrders.reduce((sum, order) => sum + order.amount, 0).toLocaleString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Orders */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Active Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeOrders.length > 0 ? (
              <div className="space-y-4">
                {activeOrders.map((order) => (
                  <div key={order.id} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-white mb-1">{order.contractName}</h3>
                        <p className="text-sm text-gray-400">Order ID: {order.id}</p>
                      </div>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Investment</div>
                        <div className="font-semibold text-white">${order.amount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Daily Return</div>
                        <div className="font-semibold text-green-400">${order.dailyReturn}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Total Return</div>
                        <div className="font-semibold text-yellow-400">${order.totalReturn.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Days Remaining</div>
                        <div className="font-semibold text-white">{order.daysRemaining}</div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Progress</span>
                        <span className="text-white">{order.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${order.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>Start: {order.startDate}</span>
                      <span>End: {order.endDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <ShoppingCart className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No active orders found</p>
                <Button className="mt-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold">
                  Browse Contracts
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Completed Orders */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Order History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {completedOrders.length > 0 ? (
              <div className="space-y-4">
                {completedOrders.map((order) => (
                  <div key={order.id} className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/50">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-white mb-1">{order.contractName}</h3>
                        <p className="text-sm text-gray-400">Order ID: {order.id}</p>
                      </div>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Completed</Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Investment</div>
                        <div className="font-semibold text-white">${order.amount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Daily Return</div>
                        <div className="font-semibold text-green-400">${order.dailyReturn}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Total Earned</div>
                        <div className="font-semibold text-yellow-400">${order.totalReturn.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Duration</div>
                        <div className="font-semibold text-white">{order.duration} days</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>Completed: {order.endDate}</span>
                      <span className="text-green-400">✓ Profit Received</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No completed orders yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
