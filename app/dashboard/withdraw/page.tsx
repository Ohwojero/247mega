"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

const withdrawalNetworks = [
  { value: "sol", label: "SOL [Network: SOLANA]", icon: "◈" },
  { value: "xrp", label: "XRP [Network: XRP]", icon: "✕" },
  { value: "usdt", label: "USDT [Network: (ERC20)-Ethereum]", icon: "₮" },
  { value: "btc", label: "BTC [Network: Bitcoin]", icon: "₿" },
]

export default function WithdrawPage() {
  const [selectedNetwork, setSelectedNetwork] = useState("")
  const [amount, setAmount] = useState("")
  const [address, setAddress] = useState("")
  const [paymentPassword, setPaymentPassword] = useState("")

  const handleWithdraw = () => {
    console.log("Withdraw:", { selectedNetwork, amount, address, paymentPassword })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Withdraw</h1>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Withdrawal Network</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={selectedNetwork} onValueChange={setSelectedNetwork}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select withdrawal network" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                {withdrawalNetworks.map((network) => (
                  <SelectItem key={network.value} value={network.value} className="text-white hover:bg-gray-700">
                    <span className="flex items-center gap-2">
                      <span>{network.icon}</span>
                      {network.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Quantity</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="number"
              placeholder="Enter USD"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Withdrawal address</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="text"
              placeholder="7ojdHEAWT6P9M4zjLFKF2LFoHyHmMTCqT3Jr279hHcZ"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Payment password</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              placeholder="Payment password"
              value={paymentPassword}
              onChange={(e) => setPaymentPassword(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Button
          onClick={handleWithdraw}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold py-3"
        >
          Withdraw
        </Button>

        {/* Withdrawal Record */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 border-l-2 border-yellow-400 pl-2">Withdrawal record</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 text-gray-400">Amount</th>
                    <th className="text-left py-3 text-gray-400">Quantity</th>
                    <th className="text-left py-3 text-gray-400">Fee USD USD</th>
                    <th className="text-left py-3 text-gray-400">Status</th>
                    <th className="text-left py-3 text-gray-400">Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-gray-500">
                      No withdrawal records found
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 mt-4">
              <Button variant="outline" size="sm" disabled className="border-gray-700 bg-transparent">
                Previous
              </Button>
              <Button size="sm" className="bg-yellow-400 text-black">
                1
              </Button>
              <Button variant="outline" size="sm" className="border-gray-700 bg-transparent">
                0
              </Button>
              <Button variant="outline" size="sm" disabled className="border-gray-700 bg-transparent">
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
