"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

interface WithdrawalToastProps {
  onClose: () => void
}

const names = [
  "Mr. Reyes Funk",
  "Ms. Sarah Johnson",
  "Mrs. Maria Garcia",
  "Mr. David Chen",
  "Ms. Emma Wilson",
  "Mr. Ahmed Hassan",
  "Mrs. Lisa Anderson",
  "Mr. Carlos Rodriguez",
  "Ms. Priya Patel",
  "Mr. James Thompson",
  "Mrs. Anna Kowalski",
  "Mr. Mohammed Ali",
  "Ms. Sophie Martin",
  "Mr. Hiroshi Tanaka",
  "Mrs. Elena Petrov",
  "Mr. John Smith",
  "Ms. Fatima Al-Zahra",
  "Mr. Pierre Dubois",
  "Mrs. Grace Kim",
  "Mr. Antonio Silva",
]

const locations = [
  { city: "Adamsshire", country: "Yemen" },
  { city: "New York", country: "United States" },
  { city: "London", country: "United Kingdom" },
  { city: "Tokyo", country: "Japan" },
  { city: "Dubai", country: "UAE" },
  { city: "Singapore", country: "Singapore" },
  { city: "Sydney", country: "Australia" },
  { city: "Toronto", country: "Canada" },
  { city: "Berlin", country: "Germany" },
  { city: "Paris", country: "France" },
  { city: "Mumbai", country: "India" },
  { city: "São Paulo", country: "Brazil" },
  { city: "Lagos", country: "Nigeria" },
  { city: "Cairo", country: "Egypt" },
  { city: "Bangkok", country: "Thailand" },
  { city: "Istanbul", country: "Turkey" },
  { city: "Moscow", country: "Russia" },
  { city: "Mexico City", country: "Mexico" },
  { city: "Seoul", country: "South Korea" },
  { city: "Jakarta", country: "Indonesia" },
]

function generateRandomAmount(): string {
  const min = 500
  const max = 50000
  const amount = Math.random() * (max - min) + min
  return amount.toFixed(2)
}

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

export function WithdrawalToast({ onClose }: WithdrawalToastProps) {
  const [message, setMessage] = useState("")

  useEffect(() => {
    const name = getRandomElement(names)
    const location = getRandomElement(locations)
    const amount = generateRandomAmount()

    setMessage(
      `Recent Withdrawal! ${name} who lives in city of ${location.city}, ${location.country}. withdraw the sum of $${amount}.`,
    )
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md bg-gradient-to-r from-orange-500 to-yellow-500 text-white p-4 rounded-lg shadow-lg animate-in slide-in-from-right-full duration-500">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="font-semibold text-sm">LIVE WITHDRAWAL</span>
          </div>
          <p className="text-sm leading-relaxed">{message}</p>
        </div>
        <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
