"use client"

import { useState } from "react"
import Image from "next/image"
import { Copy, Check, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"

interface BoletoPaymentProps {
  amount: number
}

export function BoletoPayment({ amount }: BoletoPaymentProps) {
  const [copied, setCopied] = useState(false)
  const referenceCode = "EMART-WIRE-34191-79001-01043-510047-91020"
  const dueDate = new Date()
  dueDate.setDate(dueDate.getDate() + 3)

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referenceCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-slate-50 p-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">Amount Due</p>
          <p className="text-2xl font-extrabold text-slate-900">{formatCurrency(amount)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium text-slate-500">Payment Due Date</p>
          <p className="text-sm font-bold text-slate-900">
            {dueDate.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Transfer Reference Code</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 overflow-hidden rounded-lg border bg-slate-50 px-3 py-2">
            <p className="truncate text-xs font-mono text-slate-700">{referenceCode}</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={handleCopyCode}>
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            <span className="ml-1.5">{copied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      </div>

      <div className="rounded-xl border p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/generic-barcode.png" alt="Payment Barcode" width={110} height={36} className="h-9 w-auto" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Bank Transfer Invoice</p>
              <p className="text-xs text-slate-500">Clears within 1–2 business days</p>
            </div>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="mr-1.5 h-4 w-4" />
            Print
          </Button>
        </div>
        <div className="space-y-1 text-xs text-slate-600 border-t pt-3">
          <div className="flex justify-between">
            <span>Beneficiary:</span>
            <span className="font-semibold text-slate-900">E-Mart Marketplace Holdings LLC</span>
          </div>
          <div className="flex justify-between">
            <span>Total Due:</span>
            <span className="font-semibold text-slate-900">{formatCurrency(amount)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
