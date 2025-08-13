"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { SiteLayout } from "@/components/site-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Lock } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const { login, isLoading } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await login(formData.email, formData.password)
    if (success) {
      router.push("/dashboard")
    } else {
      alert("Invalid credentials. Please try again.")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <SiteLayout>
      <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Animated Graphics */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full h-96">
              {/* Animated cryptocurrency mining illustration */}
              <img
                src="/crypto-mining-login-animation.png"
                alt="Cryptocurrency Mining Animation"
                className="w-full h-full object-contain"
              />
              {/* Floating elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 left-10 w-8 h-8 bg-primary rounded-full opacity-60 animate-bounce"></div>
                <div className="absolute top-20 right-16 w-6 h-6 bg-primary rounded-full opacity-40 animate-pulse"></div>
                <div className="absolute bottom-20 left-20 w-10 h-10 bg-primary rounded-full opacity-50 animate-bounce delay-300"></div>
                <div className="absolute bottom-32 right-12 w-4 h-4 bg-primary rounded-full opacity-70 animate-pulse delay-500"></div>
              </div>
            </div>
          </div>

          {/* Right side - Login Form */}
          <div className="w-full max-w-md mx-auto">
            <Card className="gradient-card border-border/50 shadow-2xl">
              <CardHeader className="text-center pb-8">
                <div className="w-full h-1 gradient-primary rounded-full mb-6"></div>
                <CardTitle className="text-2xl font-bold text-gradient">Welcome to login</CardTitle>
                <div className="w-full h-1 gradient-primary rounded-full mt-6"></div>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="sr-only">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-10 h-12 bg-input border-border/50 focus:border-primary"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="sr-only">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Please enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        className="pl-10 h-12 bg-input border-border/50 focus:border-primary"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full h-12 gradient-primary text-black font-semibold text-lg hover:opacity-90 transition-opacity"
                    disabled={isLoading}
                  >
                    {isLoading ? "Logging in..." : "Log in now"}
                  </Button>
                </form>

                {/* Sign up link */}
                <div className="text-center pt-4">
                  <p className="text-muted-foreground">
                    No account?{" "}
                    <Link href="/register" className="text-primary hover:underline font-medium">
                      Sign up
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SiteLayout>
  )
}
