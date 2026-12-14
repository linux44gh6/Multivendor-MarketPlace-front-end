"use client"

import { ChevronDown, Globe } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CURRENCIES, useCurrency } from "@/components/currency/currency-provider"

export function RegionCurrencySelector() {
  const { currency, setCurrencyCode } = useCurrency()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-white/20 cursor-pointer"
          aria-label="Select shipping region and currency"
        >
          <Globe className="h-3.5 w-3.5 text-amber-400" />
          <span>{currency.flag}</span>
          <span>
            {currency.code} ({currency.symbol})
          </span>
          <ChevronDown className="h-3 w-3 text-slate-300" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-60">
        <DropdownMenuLabel className="text-xs font-bold text-slate-500">
          Select Currency &amp; Region
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {CURRENCIES.map((opt) => (
          <DropdownMenuItem
            key={opt.code}
            onClick={() => setCurrencyCode(opt.code)}
            className={`flex items-center justify-between cursor-pointer text-xs ${
              opt.code === currency.code ? "bg-emerald-50 font-bold text-emerald-800" : ""
            }`}
          >
            <span className="flex items-center gap-2">
              <span>{opt.flag}</span>
              <span>{opt.region}</span>
            </span>
            <span className="font-mono text-[11px] text-slate-600">
              {opt.code} ({opt.symbol})
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
