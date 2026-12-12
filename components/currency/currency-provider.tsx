"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

export interface CurrencyOption {
  code: "USD" | "EUR" | "GBP" | "BDT" | "AED"
  symbol: string
  rate: number
  locale: string
  region: string
  flag: string
}

export const CURRENCIES: CurrencyOption[] = [
  { code: "USD", symbol: "$", rate: 1, locale: "en-US", region: "United States", flag: "🇺🇸" },
  { code: "EUR", symbol: "€", rate: 0.92, locale: "de-DE", region: "European Union", flag: "🇪🇺" },
  { code: "GBP", symbol: "£", rate: 0.79, locale: "en-GB", region: "United Kingdom", flag: "🇬🇧" },
  { code: "BDT", symbol: "৳", rate: 119.5, locale: "en-BD", region: "Bangladesh", flag: "🇧🇩" },
  { code: "AED", symbol: "AED", rate: 3.67, locale: "en-AE", region: "UAE / MENA", flag: "🇦🇪" },
]

interface CurrencyContextType {
  currency: CurrencyOption
  setCurrencyCode: (code: CurrencyOption["code"]) => void
  formatPrice: (usdAmount: number) => string
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: CURRENCIES[0],
  setCurrencyCode: () => {},
  formatPrice: (amount) => `$${amount.toFixed(2)}`,
})

const STORAGE_KEY = "emart_region_currency"

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyOption>(CURRENCIES[0])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const match = CURRENCIES.find((c) => c.code === saved)
        if (match) setCurrency(match)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const setCurrencyCode = (code: CurrencyOption["code"]) => {
    const match = CURRENCIES.find((c) => c.code === code)
    if (match) {
      setCurrency(match)
      try {
        localStorage.setItem(STORAGE_KEY, code)
      } catch {
        // ignore
      }
    }
  }

  const formatPrice = (usdAmount: number) => {
    const converted = usdAmount * currency.rate
    try {
      return new Intl.NumberFormat(currency.locale, {
        style: "currency",
        currency: currency.code,
        maximumFractionDigits: currency.code === "BDT" ? 0 : 2,
      }).format(converted)
    } catch {
      return `${currency.symbol}${converted.toFixed(2)}`
    }
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrencyCode, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
