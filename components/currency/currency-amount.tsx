"use client"

import { useCurrency } from "@/components/currency/currency-provider"

export function CurrencyAmount({ usd }: { usd: number }) {
  const { formatPrice } = useCurrency()
  return <>{formatPrice(usd)}</>
}
