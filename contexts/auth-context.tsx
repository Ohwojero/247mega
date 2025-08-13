"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  username: string
  email: string
  vipLevel: number
  balance: number
  totalDeposit: number
  totalWithdraw: number
  trialFunds: number
  referralRewards: number
  todaysEarnings: number
  totalRevenue: number
  validOrders: number
  historicalOrders: number
  referralLink: string
  activePartners: number
  totalPartners: number
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: any) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data for demo purposes
const mockUser: User = {
  id: "1",
  username: "engrdexter",
  email: "ngrovia@gmail.com",
  vipLevel: 0,
  balance: 0.0,
  totalDeposit: 0.0,
  totalWithdraw: 0.0,
  trialFunds: 100.0,
  referralRewards: 0.0,
  todaysEarnings: 0,
  totalRevenue: 0,
  validOrders: 0,
  historicalOrders: 0,
  referralLink: "https://247megafx.com/register?invite=178383",
  activePartners: 0,
  totalPartners: 0,
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth state
    const storedUser = localStorage.getItem("247megafx_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Mock authentication - in real app, this would be an API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email && password) {
      setUser(mockUser)
      localStorage.setItem("247megafx_user", JSON.stringify(mockUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const register = async (userData: any): Promise<boolean> => {
    setIsLoading(true)

    // Mock registration - in real app, this would be an API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (userData.email && userData.password) {
      const newUser = {
        ...mockUser,
        username: userData.username,
        email: userData.email,
      }
      setUser(newUser)
      localStorage.setItem("247megafx_user", JSON.stringify(newUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("247megafx_user")
  }

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isLoading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
