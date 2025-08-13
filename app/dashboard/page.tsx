"use client"

import { useAuth } from "@/contexts/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Coins } from "lucide-react"
import { useState } from "react"

export default function DashboardPage() {
  const { user } = useAuth()
  const [copied, setCopied] = useState(false)

  const handleCopyReferralLink = async () => {
    if (user?.referralLink) {
      await navigator.clipboard.writeText(user.referralLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!user) {
    return null
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Available Balance */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 flex items-center gap-2">
              <Coins className="w-5 h-5" />
              Available balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-white">$ {user.balance.toFixed(2)}</div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="text-sm text-gray-400 mb-1">Total Deposit</div>
              <div className="text-2xl font-bold text-white">$ {user.totalDeposit.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="text-sm text-gray-400 mb-1">Total Withdraw</div>
              <div className="text-2xl font-bold text-white">$ {user.totalWithdraw.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="text-sm text-gray-400 mb-1">Trial Funds</div>
              <div className="text-2xl font-bold text-white">$ {user.trialFunds.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-4">
              <div className="text-sm text-gray-400 mb-1">Referral Rewards</div>
              <div className="text-2xl font-bold text-white">$ {user.referralRewards.toFixed(2)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Earnings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-6">
              <div className="text-sm text-gray-400 mb-2">Today's earnings</div>
              <div className="text-3xl font-bold text-white">{user.todaysEarnings}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-6">
              <div className="text-sm text-gray-400 mb-2">Total revenue</div>
              <div className="text-3xl font-bold text-white">{user.totalRevenue}</div>
            </CardContent>
          </Card>
        </div>

        {/* Orders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-6">
              <div className="text-sm text-gray-400 mb-2">Valid Order</div>
              <div className="text-3xl font-bold text-white">{user.validOrders}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-6">
              <div className="text-sm text-gray-400 mb-2">Historical Orders</div>
              <div className="text-3xl font-bold text-white">{user.historicalOrders}</div>
            </CardContent>
          </Card>
        </div>

        {/* Referral Link */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">My Referral Link</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="text"
                value={user.referralLink}
                readOnly
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
              />
              <Button
                onClick={handleCopyReferralLink}
                variant="outline"
                className="border-gray-700 hover:bg-gray-800 bg-transparent"
              >
                <Copy className="w-4 h-4 mr-2" />
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
            <p className="text-sm text-gray-400">Share this link with friends to earn referral rewards</p>
          </CardContent>
        </Card>

        {/* Your Partner */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Your Partner</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">
                {user.activePartners} / {user.totalPartners}
              </div>
              <div className="flex justify-center gap-8 text-sm text-gray-400">
                <span>Active</span>
                <span>Total</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
