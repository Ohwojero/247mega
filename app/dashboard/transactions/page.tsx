"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const mockTransactions = [
  {
    type: "Deposit",
    quantity: "+100.00",
    time: "2025-08-13 08:56:26",
  },
]

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Transactions</h1>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-yellow-400 border-l-2 border-yellow-400 pl-2">Funding details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 text-gray-400">Type</th>
                    <th className="text-left py-3 text-gray-400">Quantity</th>
                    <th className="text-left py-3 text-gray-400">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {mockTransactions.map((transaction, index) => (
                    <tr key={index} className="border-b border-gray-800">
                      <td className="py-3 text-white">{transaction.type}</td>
                      <td className="py-3 text-green-400 font-semibold">{transaction.quantity}</td>
                      <td className="py-3 text-gray-300">{transaction.time}</td>
                    </tr>
                  ))}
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
