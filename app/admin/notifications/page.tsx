"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Bell, Send, Users, Plus, Eye, Edit, Trash2 } from "lucide-react"
import { useState } from "react"

// Mock notification data
const mockNotifications = [
  {
    id: "NOT001",
    title: "System Maintenance Notice",
    message: "Scheduled maintenance will occur on Sunday at 2:00 AM UTC",
    type: "system",
    recipients: "all_users",
    status: "sent",
    sentDate: "2024-01-20T10:00:00Z",
    readCount: 1247,
    totalRecipients: 1500,
  },
  {
    id: "NOT002",
    title: "New Mining Contract Available",
    message: "Check out our new Premium Mining Plan with enhanced returns",
    type: "marketing",
    recipients: "vip_users",
    status: "draft",
    sentDate: null,
    readCount: 0,
    totalRecipients: 342,
  },
  {
    id: "NOT003",
    title: "Security Alert",
    message: "Please update your password for enhanced security",
    type: "security",
    recipients: "flagged_users",
    status: "sent",
    sentDate: "2024-01-19T15:30:00Z",
    readCount: 23,
    totalRecipients: 45,
  },
]

const notificationStats = [
  {
    title: "Total Sent",
    value: "12,847",
    icon: Send,
  },
  {
    title: "Active Recipients",
    value: "8,432",
    icon: Users,
  },
  {
    title: "Open Rate",
    value: "68.5%",
    icon: Eye,
  },
  {
    title: "Pending Drafts",
    value: "5",
    icon: Bell,
  },
]

export default function AdminNotificationsPage() {
  const [isCreating, setIsCreating] = useState(false)
  const [newNotification, setNewNotification] = useState({
    title: "",
    message: "",
    type: "general",
    recipients: "all_users",
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "sent":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Sent</Badge>
      case "draft":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Draft</Badge>
      case "scheduled":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Scheduled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    const colors = {
      system: "bg-red-500/10 text-red-400 border-red-500/20",
      marketing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      security: "bg-orange-500/10 text-orange-400 border-orange-500/20",
      general: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    }
    return (
      <Badge className={colors[type as keyof typeof colors] || colors.general}>
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </Badge>
    )
  }

  const handleCreateNotification = () => {
    // Mock create notification
    console.log("Creating notification:", newNotification)
    setIsCreating(false)
    setNewNotification({ title: "", message: "", type: "general", recipients: "all_users" })
  }

  return (
    <AdminProtectedRoute requiredPermission="settings.manage">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Notification Management</h1>
              <p className="text-muted-foreground">Send notifications and announcements to users</p>
            </div>
            <Button onClick={() => setIsCreating(true)} className="gradient-primary text-black font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              Create Notification
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {notificationStats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.title} className="gradient-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Create Notification Form */}
          {isCreating && (
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Create New Notification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newNotification.title}
                      onChange={(e) => setNewNotification({ ...newNotification, title: e.target.value })}
                      placeholder="Notification title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <select
                      id="type"
                      value={newNotification.type}
                      onChange={(e) => setNewNotification({ ...newNotification, type: e.target.value })}
                      className="w-full h-10 px-3 rounded-md border border-border bg-background text-foreground"
                    >
                      <option value="general">General</option>
                      <option value="system">System</option>
                      <option value="marketing">Marketing</option>
                      <option value="security">Security</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recipients">Recipients</Label>
                  <select
                    id="recipients"
                    value={newNotification.recipients}
                    onChange={(e) => setNewNotification({ ...newNotification, recipients: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-border bg-background text-foreground"
                  >
                    <option value="all_users">All Users</option>
                    <option value="vip_users">VIP Users</option>
                    <option value="active_users">Active Users</option>
                    <option value="flagged_users">Flagged Users</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={newNotification.message}
                    onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
                    placeholder="Notification message"
                    rows={4}
                  />
                </div>
                <div className="flex items-center gap-4">
                  <Button onClick={handleCreateNotification} className="gradient-primary text-black font-semibold">
                    <Send className="w-4 h-4 mr-2" />
                    Send Notification
                  </Button>
                  <Button variant="outline" onClick={() => setIsCreating(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notifications List */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Recent Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Engagement</TableHead>
                    <TableHead>Sent Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockNotifications.map((notification) => (
                    <TableRow key={notification.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{notification.title}</div>
                          <div className="text-sm text-muted-foreground">{notification.id}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getTypeBadge(notification.type)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">{notification.recipients.replace("_", " ")}</div>
                          <div className="text-muted-foreground">{notification.totalRecipients} users</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(notification.status)}</TableCell>
                      <TableCell>
                        {notification.status === "sent" ? (
                          <div className="text-sm">
                            <div className="font-medium">{notification.readCount} reads</div>
                            <div className="text-muted-foreground">
                              {((notification.readCount / notification.totalRecipients) * 100).toFixed(1)}% rate
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {notification.sentDate ? (
                          <div className="text-sm">
                            {new Date(notification.sentDate).toLocaleDateString()}
                            <div className="text-xs text-muted-foreground">
                              {new Date(notification.sentDate).toLocaleTimeString()}
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">Not sent</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="w-4 h-4" />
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
