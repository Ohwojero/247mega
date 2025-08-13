"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"

interface AdminDeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  data: any
  type: "user" | "transaction" | "withdrawal"
  action?: string
}

export function AdminDeleteModal({ isOpen, onClose, onConfirm, data, type, action = "delete" }: AdminDeleteModalProps) {
  if (!data) return null

  const getActionText = () => {
    if (type === "user") return action === "suspend" ? "suspend" : "delete"
    if (type === "transaction") return "cancel"
    if (type === "withdrawal") return "reject"
    return action
  }

  const getWarningText = () => {
    if (type === "user") {
      return action === "suspend"
        ? `Are you sure you want to suspend user "${data.username}"? They will not be able to access their account until reactivated.`
        : `Are you sure you want to delete user "${data.username}"? This action cannot be undone and will permanently remove all user data.`
    }
    if (type === "transaction") {
      return `Are you sure you want to cancel transaction "${data.id}"? This action cannot be undone.`
    }
    if (type === "withdrawal") {
      return `Are you sure you want to reject withdrawal request "${data.id}"? The user will be notified of the rejection.`
    }
    return `Are you sure you want to ${getActionText()} this item?`
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <DialogTitle className="text-left">
              Confirm {getActionText().charAt(0).toUpperCase() + getActionText().slice(1)}
            </DialogTitle>
          </div>
        </DialogHeader>
        <div className="py-4">
          <p className="text-muted-foreground">{getWarningText()}</p>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              onConfirm()
              onClose()
            }}
          >
            {getActionText().charAt(0).toUpperCase() + getActionText().slice(1)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
