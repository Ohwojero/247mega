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
import { Mail, User, Lock, Shield, Gift } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    paymentPassword: "",
    referralCode: "",
  })
  const { register, isLoading } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle registration logic here
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match")
      return
    }
    const success = await register(formData)
    if (success) {
      router.push("/dashboard")
    } else {
      alert("Registration failed. Please try again.")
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
                src="/crypto-mining-register-animation.png"
                alt="Cryptocurrency Mining Animation"
                className="w-full h-full object-contain"
              />
              {/* Floating elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 left-10 w-8 h-8 bg-primary rounded-full opacity-60 animate-bounce"></div>
                <div className="absolute top-20 right-16 w-6 h-6 bg-primary rounded-full opacity-40 animate-pulse"></div>
                <div className="absolute bottom-20 left-20 w-10 h-10 bg-primary rounded-full opacity-50 animate-bounce delay-300"></div>
                <div className="absolute bottom-32 right-12 w-4 h-4 bg-primary rounded-full opacity-70 animate-pulse delay-500"></div>
                <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-primary/20 rounded-full opacity-30 animate-ping"></div>
              </div>
            </div>
          </div>

          {/* Right side - Registration Form */}
          <div className="w-full max-w-md mx-auto">
            <Card className="gradient-card border-border/50 shadow-2xl">
              <CardHeader className="text-center pb-8">
                <div className="w-full h-1 gradient-primary rounded-full mb-6"></div>
                <CardTitle className="text-2xl font-bold text-gradient">Welcome to register</CardTitle>
                <div className="w-full h-1 gradient-primary rounded-full mt-6"></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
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

                  {/* Username Field */}
                  <div className="space-y-2">
                    <Label htmlFor="username" className="sr-only">
                      Username
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="username"
                        name="username"
                        type="text"
                        placeholder="Create Username"
                        value={formData.username}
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
                        placeholder="Create Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="pl-10 h-12 bg-input border-border/50 focus:border-primary"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Confirm Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="sr-only">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="pl-10 h-12 bg-input border-border/50 focus:border-primary"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Payment Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="paymentPassword" className="sr-only">
                      Payment Password
                    </Label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="paymentPassword"
                        name="paymentPassword"
                        type="password"
                        placeholder="Please set a payment password"
                        value={formData.paymentPassword}
                        onChange={handleChange}
                        className="pl-10 h-12 bg-input border-border/50 focus:border-primary"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Referral Code Field */}
                  <div className="space-y-2">
                    <Label htmlFor="referralCode" className="sr-only">
                      Referral Code
                    </Label>
                    <div className="relative">
                      <Gift className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="referralCode"
                        name="referralCode"
                        type="text"
                        placeholder="Referral Code (Optional)"
                        value={formData.referralCode}
                        onChange={handleChange}
                        className="pl-10 h-12 bg-input border-border/50 focus:border-primary"
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full h-12 gradient-primary text-black font-semibold text-lg hover:opacity-90 transition-opacity mt-6"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating Account..." : "Sign Up"}
                  </Button>
                </form>

                {/* Login link */}
                <div className="text-center pt-4">
                  <p className="text-muted-foreground">
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary hover:underline font-medium">
                      Log in now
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
