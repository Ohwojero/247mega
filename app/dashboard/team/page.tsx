"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useState } from "react"

export default function TeamPage() {
  const { user } = useAuth()
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async () => {
    if (user?.referralLink) {
      await navigator.clipboard.writeText(user.referralLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Team</h1>

        {/* Earn Referral Rewards */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 border-l-2 border-yellow-400 pl-2">Earn Referral Rewards</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-6">
              As an affiliate partner of our website, you have the opportunity to make money by sharing your referral
              links with friends and family. Even if you don't invest, you can still start earning up to 7% of each
              purchase of your recommended users. Just copy and share your unique referral link with your friends and
              your referral rewards will keep growing. Follow the link above to visit your recommended link and start
              making money.
            </p>
            <Button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold">
              Affiliate
            </Button>
          </CardContent>
        </Card>

        {/* My Affiliate Link */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 border-l-2 border-yellow-400 pl-2">My Affiliate Link</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="text"
                value={user?.referralLink || ""}
                readOnly
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
              />
            </div>
            <Button
              onClick={handleCopyLink}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied ? "Copied!" : "Copy"}
            </Button>
          </CardContent>
        </Card>

        {/* Your Partner */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 border-l-2 border-yellow-400 pl-2">Your Partner</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-white mb-2">
                {user?.activePartners || 0} / {user?.totalPartners || 0}
              </div>
              <div className="flex justify-center gap-8 text-sm text-gray-400">
                <span>Active</span>
                <span>Total</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommended List */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 border-l-2 border-yellow-400 pl-2">Recommended list</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 text-gray-400">Username</th>
                    <th className="text-left py-3 text-gray-400">Level</th>
                    <th className="text-left py-3 text-gray-400">Total Deposit</th>
                    <th className="text-left py-3 text-gray-400">Join Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-gray-500">
                      No referrals found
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
