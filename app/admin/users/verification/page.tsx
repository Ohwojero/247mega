"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { UserCheck, Clock, CheckCircle, XCircle, Eye } from "lucide-react"

const pendingVerifications = [
  {
    id: "1",
    username: "newuser123",
    email: "newuser@example.com",
    documentType: "Passport",
    submittedDate: "2024-01-20",
    status: "pending",
    country: "United States",
  },
  {
    id: "2",
    username: "trader_pro",
    email: "trader@pro.com",
    documentType: "Driver License",
    submittedDate: "2024-01-19",
    status: "under_review",
    country: "Canada",
  },
  {
    id: "3",
    username: "crypto_fan",
    email: "fan@crypto.com",
    documentType: "National ID",
    submittedDate: "2024-01-18",
    status: "pending",
    country: "United Kingdom",
  },
]

export default function UserVerificationPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Pending</Badge>
      case "under_review":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Under Review</Badge>
      case "approved":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <AdminProtectedRoute requiredPermission="users.edit">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">User Verification</h1>
              <p className="text-muted-foreground">Review and approve user identity verifications</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="gradient-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
                <Clock className="h-4 w-4 text-yellow-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">23</div>
              </CardContent>
            </Card>
            <Card className="gradient-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Approved Today</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">15</div>
              </CardContent>
            </Card>
            <Card className="gradient-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Rejected Today</CardTitle>
                <XCircle className="h-4 w-4 text-red-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">3</div>
              </CardContent>
            </Card>
            <Card className="gradient-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Verified</CardTitle>
                <UserCheck className="h-4 w-4 text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">8,432</div>
              </CardContent>
            </Card>
          </div>

          {/* Pending Verifications */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Pending Verifications</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Document Type</TableHead>
                    <TableHead>Submitted Date</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingVerifications.map((verification) => (
                    <TableRow key={verification.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{verification.username}</div>
                          <div className="text-sm text-muted-foreground">{verification.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{verification.documentType}</TableCell>
                      <TableCell>{new Date(verification.submittedDate).toLocaleDateString()}</TableCell>
                      <TableCell>{verification.country}</TableCell>
                      <TableCell>{getStatusBadge(verification.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-2" />
                            Review
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
