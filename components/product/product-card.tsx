"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingCart, Star, BadgeCheck, Store, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/cart/use-cart"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useCurrency } from "@/components/currency/currency-provider"
import { useToast } from "@/components/ui/use-toast"
import { resolveProductImage } from "@/lib/image-fallback"
import type { Product } from "@/lib/types"
import { cn, formatCurrency } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  priority?: boolean
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { formatPrice } = useCurrency()
  const { toast } = useToast()

  const fallbackImg = resolveProductImage(product.name, product.categorySlug)
  const initialImg = resolveProductImage(product.name, product.categorySlug, product.images?.[0])
  const [imgSrc, setImgSrc] = useState(initialImg)

  const vendor = product.vendorName ? { id: product.vendorId, name: product.vendorName, slug: product.vendorSlug || product.vendorId, verified: true } : null
  const wishlisted = isWishlisted(product.id)
  const effectivePrice = product.isOnSale && product.salePrice ? product.salePrice : product.price
  const originalPrice =
    product.comparePrice && product.comparePrice > effectivePrice
      ? product.comparePrice
      : product.isOnSale && product.salePrice
        ? product.price
        : undefined
  const discountPct = originalPrice ? Math.round(((originalPrice - effectivePrice) / originalPrice) * 100) : 0
  const isExpressEligible = effectivePrice >= 60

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
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5">
      {/* Product Image */}
      <Link href={`/products/${product.slug}`} prefetch className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={imgSrc}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          onError={() => setImgSrc(fallbackImg)}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Deal / Best Seller Badges */}
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <Badge className="rounded-md bg-rose-600 px-2 py-0.5 text-[11px] font-black text-white hover:bg-rose-600 shadow-sm">
              {discountPct}% OFF
            </Badge>
          )}
          {product.isNew && discountPct === 0 && (
            <Badge className="rounded-md bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-blue-600 shadow-sm">
              Best Seller
            </Badge>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-sm backdrop-blur-sm transition hover:scale-105",
            wishlisted ? "text-rose-500" : "text-slate-600 hover:text-rose-500"
          )}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-rose-500")} />
        </button>

        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/55 backdrop-blur-[1px]">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-900">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        {/* Verified Vendor Chip */}
        {vendor && (
          <Link
            href={`/vendors/${vendor.slug}`}
            className="mb-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-blue-600 transition-colors w-fit"
          >
            <Store className="h-3 w-3 text-blue-600" />
            <span className="truncate max-w-[165px]">{vendor.name}</span>
            {vendor.verified && <BadgeCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
          </Link>
        )}

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700"
        >
          {product.name}
        </Link>

        {/* Rating + Review Count */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-3.5 w-3.5",
                  i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200"
                )}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-slate-800">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-slate-400">({product.reviewCount})</span>
        </div>

        {/* Express Delivery Tag */}
        {isExpressEligible && (
          <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-blue-700">
            <Zap className="h-3 w-3 fill-amber-400 text-amber-500" />
            <span>E-Mart Express</span>
            <span className="font-normal text-slate-500">• Free Delivery</span>
          </div>
        )}

        {/* Price + High-Converting Amber Gold Add-to-Cart */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
          <div>
            <div className="text-lg font-black tracking-tight text-slate-950">{formatPrice(effectivePrice)}</div>
            {originalPrice && (
              <div className="text-xs text-slate-400 line-through">{formatPrice(originalPrice)}</div>
            )}
          </div>
          <Button
            type="button"
            size="sm"
            disabled={product.stock === 0}
            onClick={handleQuickAdd}
            className="h-9 rounded-xl bg-amber-400 px-3.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300 shadow-sm transition-colors"
          >
            <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
