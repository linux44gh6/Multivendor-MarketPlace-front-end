"use client"

import { useEffect, useState } from "react"
import { Flame, Clock, ShieldCheck } from "lucide-react"
import { ProductCard } from "@/components/product/product-card"
import { getFlashSaleProducts } from "@/lib/data/products"

const flashProducts = getFlashSaleProducts()

export default function FlashSalePage() {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18)

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0")
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0")
  const secs = String(secondsLeft % 60).padStart(2, "0")

  return (
    <div className="container py-10 space-y-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 p-8 sm:p-10 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
              <Flame className="h-3.5 w-3.5" />
              Verified Vendor Flash Deals
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Today&apos;s Flash Sale</h1>
            <p className="max-w-xl text-sm sm:text-base text-rose-50">
              Limited-time markdowns across electronics, fashion, home & beauty — all backed by 30-day Buyer Protection.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-950/30 px-5 py-4 backdrop-blur-md">
            <Clock className="h-5 w-5 text-amber-200" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-rose-100">Ends In</p>
              <p className="font-mono text-2xl font-extrabold tracking-wider">
                {hours}:{mins}:{secs}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-600">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span>All flash sale items are authentic, shipped by verified sellers, and eligible for code WELCOME10.</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {flashProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
