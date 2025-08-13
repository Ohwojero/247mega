"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function PasswordPage() {
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleModify = () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match")
      return
    }
    console.log("Password change:", { oldPassword, newPassword })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Change Password</h1>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Old password</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              placeholder="Please enter your old password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">New password</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              placeholder="Please enter a new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400">Confirm Password</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              placeholder="Please enter a confirmation password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
