"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Heart, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product/product-card"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { marketplaceApi } from "@/lib/api"
import type { Product } from "@/lib/types"

export default function WishlistPage() {
  const { wishlistIds, clearWishlist } = useWishlist()
  const [allProducts, setAllProducts] = useState<Product[]>([])
  useEffect(() => {
    marketplaceApi.fetchProducts().then(setAllProducts).catch(() => {})
  }, [])
  const savedProducts = allProducts.filter((p) => wishlistIds.includes(p.id))

  return (
    <div className="container py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Saved Wishlist</h1>
          <p className="mt-1 text-sm text-slate-500">
            {savedProducts.length} {savedProducts.length === 1 ? "item" : "items"} saved for later
          </p>
        </div>
        {savedProducts.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearWishlist} className="gap-1.5 text-rose-600 hover:text-rose-700 w-fit">
            <Trash2 className="h-4 w-4" />
            Clear Wishlist
          </Button>
        )}
      </div>

      {savedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Your wishlist is empty</h2>
          <p className="mt-2 text-sm text-slate-500">
            Tap the heart icon on any product to save it here and track deals from your favorite stores.
          </p>
          <Button asChild className="mt-6 bg-emerald-600 text-white hover:bg-emerald-700">
            <Link href="/products">Discover Products</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
