"use client"

import type React from "react"
import { useState } from "react"
import { CreditCard, Lock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { formatCurrency } from "@/lib/utils"

interface CreditCardFormProps {
  amount?: number
}

export function CreditCardForm({ amount = 0 }: CreditCardFormProps) {
  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [expiryMonth, setExpiryMonth] = useState("")
  const [expiryYear, setExpiryYear] = useState("")
  const [cvv, setCvv] = useState("")
  const [saveCard, setSaveCard] = useState(false)

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "")
    const groups = []
    for (let i = 0; i < digits.length; i += 4) {
      groups.push(digits.slice(i, i + 4))
    }
    return groups.join(" ").trim()
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    if (formatted.length <= 19) setCardNumber(formatted)
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    if (value.length <= 4) setCvv(value)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="card-number">Card Number</Label>
        <div className="relative">
          <Input
            id="card-number"
            placeholder="0000 0000 0000 0000"
            value={cardNumber}
            onChange={handleCardNumberChange}
          />
          <CreditCard className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="card-name">Cardholder Name</Label>
        <Input
          id="card-name"
          placeholder="Name as printed on card"
          value={cardName}
          onChange={(e) => setCardName(e.target.value.toUpperCase())}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Expiration Date</Label>
          <div className="flex gap-2">
            <Select value={expiryMonth} onValueChange={setExpiryMonth}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="MM" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }, (_, i) => {
                  const month = String(i + 1).padStart(2, "0")
                  return (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>

            <Select value={expiryYear} onValueChange={setExpiryYear}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="YYYY" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 10 }, (_, i) => {
                  const year = String(new Date().getFullYear() + i)
                  return (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="cvv">Security Code (CVV)</Label>
          <Input id="cvv" placeholder="123" value={cvv} onChange={handleCvvChange} />
        </div>
      </div>

      {amount > 0 && (
        <div className="space-y-1.5">
          <Label>Payment Plan</Label>
          <Select defaultValue="1">
            <SelectTrigger>
              <SelectValue placeholder="Select payment plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Pay in full — {formatCurrency(amount)}</SelectItem>
              <SelectItem value="2">2 interest-free payments of {formatCurrency(amount / 2)}</SelectItem>
              <SelectItem value="3">3 interest-free payments of {formatCurrency(amount / 3)}</SelectItem>
              <SelectItem value="4">4 interest-free payments of {formatCurrency(amount / 4)}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center space-x-2">
          <Checkbox id="save-card" checked={saveCard} onCheckedChange={(checked) => setSaveCard(Boolean(checked))} />
          <Label htmlFor="save-card" className="text-xs font-normal text-slate-600 cursor-pointer">
            Save card securely for faster checkout
          </Label>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
          <Lock className="h-3 w-3" /> PCI-DSS Secured
        </span>
      </div>
    </div>
  )
}
