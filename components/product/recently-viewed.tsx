"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { History, ArrowRight } from "lucide-react"
import { ProductCard } from "@/components/product/product-card"
import { marketplaceApi } from "@/lib/api"
import type { Product } from "@/lib/types"

const STORAGE_KEY = "emart_recently_viewed"

export function recordRecentlyViewed(productId: string) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const prev: string[] = raw ? JSON.parse(raw) : []
    const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 8)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
}

interface RecentlyViewedProps {
  excludeProductId?: string
  title?: string
}

export function RecentlyViewed({
  excludeProductId,
  title = "Recently Viewed — Pick Up Where You Left Off",
}: RecentlyViewedProps) {
  const [items, setItems] = useState<Product[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const ids: string[] = JSON.parse(raw)
      if (ids.length === 0) return
      marketplaceApi.fetchProducts().then((allProducts) => {
        const matched = ids
          .filter((id) => id !== excludeProductId)
          .map((id) => allProducts.find((p) => p.id === id))
          .filter((p): p is Product => Boolean(p))
          .slice(0, 4)
        setItems(matched)
      }).catch(() => {})
    } catch {
      // ignore
    }
  }, [excludeProductId])

  if (items.length === 0) return null

  return (
    <section className="py-10 bg-white border-t border-slate-200/80">
      <div className="container space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">{title}</h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center text-xs sm:text-sm font-bold text-blue-600 hover:underline"
          >
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
