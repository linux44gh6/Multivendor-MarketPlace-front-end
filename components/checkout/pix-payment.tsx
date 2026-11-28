"use client"

import { useState } from "react"
import Image from "next/image"
import { Copy, Check, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"

interface PixPaymentProps {
  amount: number
}

export function PixPayment({ amount }: PixPaymentProps) {
  const [copied, setCopied] = useState(false)
  const paymentCode =
    "EMART-INSTANT-PAY-00020126580014EMART.MARKETPLACE.PAY0136a629532e-7693-4846-b028-f142082d7b07"

  const handleCopyCode = () => {
    navigator.clipboard.writeText(paymentCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            5% Instant Pay Discount Applied
          </p>
          <p className="text-2xl font-extrabold text-emerald-800 mt-0.5">{formatCurrency(amount)}</p>
        </div>
        <ShieldCheck className="h-8 w-8 text-emerald-600" />
      </div>

      <div className="flex flex-col items-center space-y-3">
        <div className="relative h-52 w-52 overflow-hidden rounded-2xl border bg-white p-3 shadow-sm">
          <Image src="/qr-code.png" alt="Instant Pay QR Code" width={200} height={200} className="h-full w-full" />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-slate-900">Scan QR code with your banking or wallet app</p>
          <p className="text-xs text-slate-500">Order confirmation happens automatically within seconds</p>
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Or Copy Payment Code</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 overflow-hidden rounded-lg border bg-slate-50 px-3 py-2">
            <p className="truncate text-xs font-mono text-slate-700">{paymentCode}</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={handleCopyCode}>
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            <span className="ml-1.5">{copied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
