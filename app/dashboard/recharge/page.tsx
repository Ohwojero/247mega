"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const depositNetworks = [
  { name: "USDT", network: "(ERC20)-Ethereum", icon: "₮", color: "text-green-400" },
  { name: "ETH", network: "Ethereum", icon: "◆", color: "text-blue-400" },
  { name: "USDT", network: "(ERC20)-Ethereum", icon: "₮", color: "text-green-400" },
  { name: "USDC", network: "Ethereum", icon: "◉", color: "text-blue-500" },
  { name: "BTC", network: "Bitcoin", icon: "₿", color: "text-orange-400" },
  { name: "USDT", network: "(TRC20)-Tron", icon: "₮", color: "text-green-400", highlighted: true },
  { name: "BCH", network: "Bitcoin Cash", icon: "◈", color: "text-green-500" },
  { name: "LTC", network: "Litecoin", icon: "Ł", color: "text-gray-400" },
  { name: "DOGE", network: "Dogecoin", icon: "Ð", color: "text-yellow-400" },
  { name: "BNB", network: "(BEP20)-BNB", icon: "◆", color: "text-yellow-500" },
  { name: "XRP", network: "XRP", icon: "✕", color: "text-blue-300" },
  { name: "TRUMP", network: "SOLANA", icon: "🏛️", color: "text-red-400" },
  { name: "SOL", network: "SOLANA", icon: "◈", color: "text-purple-400" },
]

export default function RechargePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Recharge</h1>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Deposit Network</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {depositNetworks.map((network, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    network.highlighted
                      ? "bg-yellow-400/10 border border-yellow-400/30"
                      : "bg-gray-800/50 hover:bg-gray-800"
                  }`}
                >
                  <span className={`text-xl ${network.color}`}>{network.icon}</span>
                  <div className="flex-1">
                    <span className="text-white font-medium">{network.name}</span>
                    <span className="text-gray-400 ml-2">[Network: {network.network}]</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
