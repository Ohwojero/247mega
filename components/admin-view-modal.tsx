"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink } from "lucide-react"

interface AdminViewModalProps {
  isOpen: boolean
  onClose: () => void
  data: any
  type: "user" | "transaction" | "withdrawal"
}

export function AdminViewModal({ isOpen, onClose, data, type }: AdminViewModalProps) {
  if (!data) return null

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const renderUserDetails = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Username</label>
          <p className="text-foreground">{data.username}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Email</label>
          <p className="text-foreground">{data.email}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">VIP Level</label>
          <p className="text-foreground">VIP {data.vipLevel}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Status</label>
          <Badge className={data.status === "active" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}>
            {data.status}
          </Badge>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Balance</label>
          <p className="text-foreground">${data.balance?.toFixed(2)}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Total Deposit</label>
          <p className="text-foreground">${data.totalDeposit?.toFixed(2)}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Country</label>
          <p className="text-foreground">{data.country}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Join Date</label>
          <p className="text-foreground">{new Date(data.joinDate).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )

  const renderTransactionDetails = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Transaction ID</label>
          <div className="flex items-center gap-2">
            <code className="text-sm bg-muted/20 px-2 py-1 rounded">{data.id}</code>
            <Button size="sm" variant="ghost" onClick={() => copyToClipboard(data.id)}>
              <Copy className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">User</label>
          <p className="text-foreground">{data.username}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Type</label>
          <Badge
            className={data.type === "deposit" ? "bg-green-500/10 text-green-400" : "bg-orange-500/10 text-orange-400"}
          >
            {data.type}
          </Badge>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Amount</label>
          <p className="text-foreground">${data.amount?.toLocaleString()}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Currency</label>
          <p className="text-foreground">{data.currency}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Network</label>
          <p className="text-foreground">{data.network}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Status</label>
          <Badge
            className={
              data.status === "completed"
                ? "bg-green-500/10 text-green-400"
                : data.status === "pending"
                  ? "bg-yellow-500/10 text-yellow-400"
                  : "bg-red-500/10 text-red-400"
            }
          >
            {data.status}
          </Badge>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Fee</label>
          <p className="text-foreground">${data.fee}</p>
        </div>
      </div>
      {data.txHash && (
        <div>
          <label className="text-sm font-medium text-muted-foreground">Transaction Hash</label>
          <div className="flex items-center gap-2">
            <code className="text-sm bg-muted/20 px-2 py-1 rounded">{data.txHash}</code>
            <Button size="sm" variant="ghost" onClick={() => copyToClipboard(data.txHash)}>
              <Copy className="w-3 h-3" />
            </Button>
            <Button size="sm" variant="ghost">
              <ExternalLink className="w-3 h-3" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )

  const renderWithdrawalDetails = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Request ID</label>
          <div className="flex items-center gap-2">
            <code className="text-sm bg-muted/20 px-2 py-1 rounded">{data.id}</code>
            <Button size="sm" variant="ghost" onClick={() => copyToClipboard(data.id)}>
              <Copy className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">User</label>
          <p className="text-foreground">{data.username}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Amount</label>
          <p className="text-foreground">${data.amount?.toLocaleString()}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Currency</label>
          <p className="text-foreground">{data.currency}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Network</label>
          <p className="text-foreground">{data.network}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Status</label>
          <Badge
            className={
              data.status === "approved"
                ? "bg-green-500/10 text-green-400"
                : data.status === "pending"
                  ? "bg-yellow-500/10 text-yellow-400"
                  : data.status === "under_review"
                    ? "bg-orange-500/10 text-orange-400"
                    : "bg-red-500/10 text-red-400"
            }
          >
            {data.status.replace("_", " ")}
          </Badge>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Fee</label>
          <p className="text-foreground">${data.fee}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Request Date</label>
          <p className="text-foreground">{new Date(data.requestDate).toLocaleString()}</p>
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-muted-foreground">Withdrawal Address</label>
        <div className="flex items-center gap-2">
          <code className="text-sm bg-muted/20 px-2 py-1 rounded break-all">{data.address}</code>
          <Button size="sm" variant="ghost" onClick={() => copyToClipboard(data.address)}>
            <Copy className="w-3 h-3" />
          </Button>
        </div>
      </div>
      {data.adminNotes && (
        <div>
          <label className="text-sm font-medium text-muted-foreground">Admin Notes</label>
          <p className="text-foreground bg-muted/20 p-3 rounded">{data.adminNotes}</p>
        </div>
      )}
    </div>
  )

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {type === "user" && `User Details - ${data.username}`}
            {type === "transaction" && `Transaction Details - ${data.id}`}
            {type === "withdrawal" && `Withdrawal Details - ${data.id}`}
          </DialogTitle>
        </DialogHeader>
        {type === "user" && renderUserDetails()}
        {type === "transaction" && renderTransactionDetails()}
        {type === "withdrawal" && renderWithdrawalDetails()}
      </DialogContent>
    </Dialog>
  )
}
