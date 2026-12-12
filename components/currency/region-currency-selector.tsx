"use client"

import { ChevronDown, MapPin } from "lucide-react"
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
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
          aria-label="Select shipping region and currency"
        >
          <MapPin className="h-3.5 w-3.5 text-amber-400" />
          <span className="hidden sm:inline">{currency.flag}</span>
          <span>{currency.code}</span>
          <ChevronDown className="h-3 w-3 text-slate-400" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel className="text-xs font-bold text-slate-500">
          Deliver To &amp; Currency
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {CURRENCIES.map((opt) => (
          <DropdownMenuItem
            key={opt.code}
            onClick={() => setCurrencyCode(opt.code)}
            className={`flex items-center justify-between cursor-pointer text-xs ${
              opt.code === currency.code ? "bg-blue-50 font-bold text-blue-700" : ""
            }`}
          >
            <span className="flex items-center gap-2">
              <span>{opt.flag}</span>
              <span>{opt.region}</span>
            </span>
            <span className="font-mono text-[11px] text-slate-500">{opt.code}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
