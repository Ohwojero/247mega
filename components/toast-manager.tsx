"use client"

import { useState, useEffect } from "react"
import { WithdrawalToast } from "./withdrawal-toast"

export function ToastManager() {
  const [showToast, setShowToast] = useState(false)
  const [toastKey, setToastKey] = useState(0) // Added key to force new toast data

  useEffect(() => {
    const startToastCycle = () => {
      // Show toast
      setShowToast(true)
      setToastKey((prev) => prev + 1) // Force new random data

      // Auto-hide toast after 4 seconds
      setTimeout(() => {
        setShowToast(false)
      }, 4000)
    }

    // Show first toast after 2 seconds
    const initialTimer = setTimeout(startToastCycle, 2000)

    // Then show toast every 6 seconds
    const interval = setInterval(startToastCycle, 6000)

    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
    }
  }, [])

  const handleCloseToast = () => {
    setShowToast(false)
  }

  if (!showToast) return null

  return <WithdrawalToast key={toastKey} onClose={handleCloseToast} />
}
