"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function PaymentPasswordPage() {
  const [oldPaymentPassword, setOldPaymentPassword] = useState("")
  const [newPaymentPassword, setNewPaymentPassword] = useState("")
  const [confirmPaymentPassword, setConfirmPaymentPassword] = useState("")

  const handleModify = () => {
    if (newPaymentPassword !== confirmPaymentPassword) {
      alert("Payment passwords do not match")
      return
    }
    console.log("Payment password change:", { oldPaymentPassword, newPaymentPassword })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Change Payment Password</h1>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Old payment password</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              placeholder="Please enter your old password"
              value={oldPaymentPassword}
              onChange={(e) => setOldPaymentPassword(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">New payment password</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              placeholder="Please enter a new password"
              value={newPaymentPassword}
              onChange={(e) => setNewPaymentPassword(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Confirm payment password</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              placeholder="Please enter a confirmation password"
              value={confirmPaymentPassword}
              onChange={(e) => setConfirmPaymentPassword(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Button
          onClick={handleModify}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold py-3"
        >
          Modify
        </Button>
      </div>
    </DashboardLayout>
  )
}
