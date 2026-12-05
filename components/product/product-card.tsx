"use client"

import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingCart, Star, BadgeCheck, Store } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/cart/use-cart"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useToast } from "@/components/ui/use-toast"
import { getVendorById } from "@/lib/data/vendors"
import type { Product } from "@/lib/types"
import { cn, formatCurrency } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  priority?: boolean
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { toast } = useToast()

  const vendor = getVendorById(product.vendorId)
  const wishlisted = isWishlisted(product.id)
  const effectivePrice = product.isOnSale && product.salePrice ? product.salePrice : product.price
  const originalPrice =
    product.comparePrice && product.comparePrice > effectivePrice
      ? product.comparePrice
      : product.isOnSale && product.salePrice
        ? product.price
        : undefined
  const discountPct = originalPrice ? Math.round(((originalPrice - effectivePrice) / originalPrice) * 100) : 0

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (product.stock <= 0) return

    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: effectivePrice,
      quantity: 1,
      image: product.images[0],
      slug: product.slug,
      vendorId: product.vendorId,
      vendorName: vendor?.name || "Verified Seller",
      vendorSlug: vendor?.slug || "",
    })

    toast({
      title: "Added to cart",
      description: `${product.name} was added to your shopping cart.`,
    })
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const added = toggleWishlist(product.id)
    toast({
      title: added ? "Saved to wishlist" : "Removed from wishlist",
      description: added ? `${product.name} saved for later.` : `${product.name} removed from your wishlist.`,
    })
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-slate-900/5">
      {/* Image */}
      <Link href={`/products/${product.slug}`} prefetch className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={product.images[0] || "/placeholder.svg"}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <Badge className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white hover:bg-rose-600">
              -{discountPct}%
            </Badge>
          )}
          {product.isNew && discountPct === 0 && (
            <Badge className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white hover:bg-emerald-600">
              New
            </Badge>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition hover:scale-105",
            wishlisted ? "text-rose-500" : "text-slate-600 hover:text-rose-500"
          )}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-rose-500")} />
        </button>

        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px]">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-900">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        {/* Vendor Chip */}
        {vendor && (
          <Link
            href={`/vendors/${vendor.slug}`}
            className="mb-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-emerald-600 transition-colors w-fit"
          >
            <Store className="h-3 w-3 text-emerald-600" />
            <span className="truncate max-w-[160px]">{vendor.name}</span>
            {vendor.verified && <BadgeCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
          </Link>
        )}

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="ml-1 text-xs font-semibold text-slate-800">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-xs text-slate-400">({product.reviewCount})</span>
          <span className="ml-auto text-[11px] text-slate-400">{product.category}</span>
        </div>

        {/* Price + Quick Add */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <div className="text-base font-bold text-slate-900">{formatCurrency(effectivePrice)}</div>
            {originalPrice && (
              <div className="text-xs text-slate-400 line-through">{formatCurrency(originalPrice)}</div>
            )}
          </div>
          <Button
            type="button"
            size="sm"
            disabled={product.stock === 0}
            onClick={handleQuickAdd}
            className="h-9 rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors"
          >
            <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
