import type { Metadata } from "next"
import { Flame, ShieldCheck } from "lucide-react"
import { ProductCard } from "@/components/product/product-card"
import { FlashSaleCountdown } from "@/components/flash-sale/flash-sale-countdown"
import { getServerFlashSaleProducts } from "@/lib/server-data"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Flash Deals — E-Mart Marketplace",
  description: "Limited-time verified vendor markdowns across electronics, fashion, home & beauty.",
}

export default async function FlashSalePage() {
  const flashProducts = await getServerFlashSaleProducts()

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
              Limited-time markdowns across electronics, fashion, home &amp; beauty — all backed by 30-day Buyer
              Protection.
            </p>
          </div>

          <FlashSaleCountdown />
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-600">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span>All flash sale items are authentic, shipped by verified sellers, and eligible for code WELCOME10.</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {flashProducts.map((product, idx) => (
          <ProductCard key={product.id} product={product} priority={idx < 4} />
        ))}
      </div>
    </div>
  )
}
