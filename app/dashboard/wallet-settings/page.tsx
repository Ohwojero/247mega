"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

export default function WalletSettingsPage() {
  const [selectedNetwork, setSelectedNetwork] = useState("xrp")
  const [walletAddress, setWalletAddress] = useState("234567876543")

  const handleSubmit = () => {
    console.log("Wallet settings:", { selectedNetwork, walletAddress })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Wallet Settings</h1>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Withdrawal Network</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={selectedNetwork} onValueChange={setSelectedNetwork}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="xrp" className="text-white hover:bg-gray-700">
                  <span className="flex items-center gap-2">
                    <span>✕</span>
                    XRP [Network: XRP]
                  </span>
                </SelectItem>
                <SelectItem value="sol" className="text-white hover:bg-gray-700">
                  <span className="flex items-center gap-2">
                    <span>◈</span>
                    SOL [Network: SOLANA]
                  </span>
                </SelectItem>
                <SelectItem value="usdt" className="text-white hover:bg-gray-700">
                  <span className="flex items-center gap-2">
                    <span>₮</span>
                    USDT [Network: (ERC20)-Ethereum]
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Wallet address</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="text"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              className="bg-white border-gray-300 text-black"
            />
          </CardContent>
        </Card>

        <Button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold py-3"
        >
          Submit
        </Button>
      </div>
    </DashboardLayout>
  )
}
