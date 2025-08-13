"use client"

import { AdminProtectedRoute } from "@/components/admin-protected-route"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Globe, Shield, Bell, CreditCard, Database, Server, Save, RefreshCw, AlertTriangle } from "lucide-react"
import { useState } from "react"

// Mock settings data
const mockSettings = {
  general: {
    siteName: "247megafx",
    siteDescription: "Professional cryptocurrency mining platform",
    supportEmail: "support@247megafx.com",
    maintenanceMode: false,
    registrationEnabled: true,
    emailVerificationRequired: true,
  },
  security: {
    twoFactorRequired: false,
    passwordMinLength: 8,
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    ipWhitelist: "",
    apiRateLimit: 1000,
  },
  financial: {
    minWithdrawal: 10,
    maxWithdrawal: 50000,
    withdrawalFee: 2.5,
    minDeposit: 10,
    maxDeposit: 100000,
    dailyWithdrawalLimit: 10000,
    autoProcessWithdrawals: false,
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    adminAlerts: true,
    userWelcomeEmail: true,
    withdrawalNotifications: true,
  },
  system: {
    backupFrequency: "daily",
    logRetention: 90,
    cacheEnabled: true,
    debugMode: false,
    apiVersion: "v1.0",
    serverStatus: "operational",
  },
}

const systemStatus = [
  { name: "Database", status: "operational", uptime: "99.9%" },
  { name: "API Server", status: "operational", uptime: "99.8%" },
  { name: "Payment Gateway", status: "operational", uptime: "99.7%" },
  { name: "Email Service", status: "operational", uptime: "99.9%" },
  { name: "Backup System", status: "warning", uptime: "98.5%" },
  { name: "Monitoring", status: "operational", uptime: "100%" },
]

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(mockSettings)
  const [activeTab, setActiveTab] = useState("general")
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    // Mock save operation
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    // Show success message
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Operational</Badge>
      case "warning":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Warning</Badge>
      case "error":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Error</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <AdminProtectedRoute requiredPermission="settings.manage">
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">System Settings</h1>
              <p className="text-muted-foreground">Configure platform settings and system parameters</p>
            </div>
            <Button onClick={handleSave} disabled={isSaving} className="gradient-primary text-black font-semibold">
              {isSaving ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>

          {/* System Status Overview */}
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Server className="w-5 h-5" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {systemStatus.map((service) => (
                  <div key={service.name} className="flex items-center justify-between p-3 bg-muted/10 rounded-lg">
                    <div>
                      <div className="font-medium text-foreground">{service.name}</div>
                      <div className="text-sm text-muted-foreground">Uptime: {service.uptime}</div>
                    </div>
                    {getStatusBadge(service.status)}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Settings Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="financial">Financial</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="system">System</TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general">
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    General Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="siteName">Site Name</Label>
                      <Input
                        id="siteName"
                        value={settings.general.siteName}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            general: { ...settings.general, siteName: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supportEmail">Support Email</Label>
                      <Input
                        id="supportEmail"
                        type="email"
                        value={settings.general.supportEmail}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            general: { ...settings.general, supportEmail: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="siteDescription">Site Description</Label>
                    <Textarea
                      id="siteDescription"
                      value={settings.general.siteDescription}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          general: { ...settings.general, siteDescription: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Maintenance Mode</Label>
                        <p className="text-sm text-muted-foreground">Temporarily disable site access</p>
                      </div>
                      <Switch
                        checked={settings.general.maintenanceMode}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            general: { ...settings.general, maintenanceMode: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Registration Enabled</Label>
                        <p className="text-sm text-muted-foreground">Allow new user registrations</p>
                      </div>
                      <Switch
                        checked={settings.general.registrationEnabled}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            general: { ...settings.general, registrationEnabled: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Email Verification Required</Label>
                        <p className="text-sm text-muted-foreground">Require email verification for new accounts</p>
                      </div>
                      <Switch
                        checked={settings.general.emailVerificationRequired}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            general: { ...settings.general, emailVerificationRequired: checked },
                          })
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security">
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Security Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                      <Input
                        id="passwordMinLength"
                        type="number"
                        value={settings.security.passwordMinLength}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            security: { ...settings.security, passwordMinLength: Number.parseInt(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                      <Input
                        id="sessionTimeout"
                        type="number"
                        value={settings.security.sessionTimeout}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            security: { ...settings.security, sessionTimeout: Number.parseInt(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                      <Input
                        id="maxLoginAttempts"
                        type="number"
                        value={settings.security.maxLoginAttempts}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            security: { ...settings.security, maxLoginAttempts: Number.parseInt(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apiRateLimit">API Rate Limit (per hour)</Label>
                      <Input
                        id="apiRateLimit"
                        type="number"
                        value={settings.security.apiRateLimit}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            security: { ...settings.security, apiRateLimit: Number.parseInt(e.target.value) },
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ipWhitelist">IP Whitelist (comma-separated)</Label>
                    <Textarea
                      id="ipWhitelist"
                      placeholder="192.168.1.1, 10.0.0.1"
                      value={settings.security.ipWhitelist}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          security: { ...settings.security, ipWhitelist: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Two-Factor Authentication Required</Label>
                      <p className="text-sm text-muted-foreground">Require 2FA for all users</p>
                    </div>
                    <Switch
                      checked={settings.security.twoFactorRequired}
                      onCheckedChange={(checked) =>
                        setSettings({
                          ...settings,
                          security: { ...settings.security, twoFactorRequired: checked },
                        })
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Financial Settings */}
            <TabsContent value="financial">
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Financial Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="minWithdrawal">Minimum Withdrawal ($)</Label>
                      <Input
                        id="minWithdrawal"
                        type="number"
                        value={settings.financial.minWithdrawal}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            financial: { ...settings.financial, minWithdrawal: Number.parseFloat(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxWithdrawal">Maximum Withdrawal ($)</Label>
                      <Input
                        id="maxWithdrawal"
                        type="number"
                        value={settings.financial.maxWithdrawal}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            financial: { ...settings.financial, maxWithdrawal: Number.parseFloat(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="withdrawalFee">Withdrawal Fee (%)</Label>
                      <Input
                        id="withdrawalFee"
                        type="number"
                        step="0.1"
                        value={settings.financial.withdrawalFee}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            financial: { ...settings.financial, withdrawalFee: Number.parseFloat(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dailyWithdrawalLimit">Daily Withdrawal Limit ($)</Label>
                      <Input
                        id="dailyWithdrawalLimit"
                        type="number"
                        value={settings.financial.dailyWithdrawalLimit}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            financial: {
                              ...settings.financial,
                              dailyWithdrawalLimit: Number.parseFloat(e.target.value),
                            },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="minDeposit">Minimum Deposit ($)</Label>
                      <Input
                        id="minDeposit"
                        type="number"
                        value={settings.financial.minDeposit}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            financial: { ...settings.financial, minDeposit: Number.parseFloat(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxDeposit">Maximum Deposit ($)</Label>
                      <Input
                        id="maxDeposit"
                        type="number"
                        value={settings.financial.maxDeposit}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            financial: { ...settings.financial, maxDeposit: Number.parseFloat(e.target.value) },
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto-Process Withdrawals</Label>
                      <p className="text-sm text-muted-foreground">Automatically process withdrawal requests</p>
                    </div>
                    <Switch
                      checked={settings.financial.autoProcessWithdrawals}
                      onCheckedChange={(checked) =>
                        setSettings({
                          ...settings,
                          financial: { ...settings.financial, autoProcessWithdrawals: checked },
                        })
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications">
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Notification Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send email notifications to users</p>
                      </div>
                      <Switch
                        checked={settings.notifications.emailNotifications}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            notifications: { ...settings.notifications, emailNotifications: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>SMS Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send SMS notifications to users</p>
                      </div>
                      <Switch
                        checked={settings.notifications.smsNotifications}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            notifications: { ...settings.notifications, smsNotifications: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send push notifications to mobile apps</p>
                      </div>
                      <Switch
                        checked={settings.notifications.pushNotifications}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            notifications: { ...settings.notifications, pushNotifications: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Admin Alerts</Label>
                        <p className="text-sm text-muted-foreground">Send alerts to administrators</p>
                      </div>
                      <Switch
                        checked={settings.notifications.adminAlerts}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            notifications: { ...settings.notifications, adminAlerts: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>User Welcome Email</Label>
                        <p className="text-sm text-muted-foreground">Send welcome email to new users</p>
                      </div>
                      <Switch
                        checked={settings.notifications.userWelcomeEmail}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            notifications: { ...settings.notifications, userWelcomeEmail: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Withdrawal Notifications</Label>
                        <p className="text-sm text-muted-foreground">Notify users about withdrawal status</p>
                      </div>
                      <Switch
                        checked={settings.notifications.withdrawalNotifications}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            notifications: { ...settings.notifications, withdrawalNotifications: checked },
                          })
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* System Settings */}
            <TabsContent value="system">
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    System Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="logRetention">Log Retention (days)</Label>
                      <Input
                        id="logRetention"
                        type="number"
                        value={settings.system.logRetention}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            system: { ...settings.system, logRetention: Number.parseInt(e.target.value) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apiVersion">API Version</Label>
                      <Input id="apiVersion" value={settings.system.apiVersion} readOnly />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Cache Enabled</Label>
                        <p className="text-sm text-muted-foreground">Enable system caching for better performance</p>
                      </div>
                      <Switch
                        checked={settings.system.cacheEnabled}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            system: { ...settings.system, cacheEnabled: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Debug Mode</Label>
                        <p className="text-sm text-muted-foreground">
                          Enable debug logging (not recommended for production)
                        </p>
                      </div>
                      <Switch
                        checked={settings.system.debugMode}
                        onCheckedChange={(checked) =>
                          setSettings({
                            ...settings,
                            system: { ...settings.system, debugMode: checked },
                          })
                        }
                      />
                    </div>
                  </div>
                  {settings.system.debugMode && (
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-yellow-400">Debug Mode Enabled</p>
                        <p className="text-sm text-muted-foreground">
                          Debug mode should only be enabled during development. Disable it in production environments.
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AdminLayout>
    </AdminProtectedRoute>
  )
}
