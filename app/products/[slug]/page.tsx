"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  ChevronRight,
  Star,
  Truck,
  ShieldCheck,
  Heart,
  Store,
  BadgeCheck,
  MessageCircle,
  RotateCcw,
  CheckCircle2,
  Clock,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ProductGallery } from "@/components/product/product-gallery"
import { ProductQuantityInline } from "@/components/product/product-quantity-inline"
import { AddToCartButton } from "@/components/product/add-to-cart-button"
import { RelatedProducts } from "@/components/product/related-products"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { useToast } from "@/components/ui/use-toast"
import { getProductBySlug } from "@/lib/data/products"
import { getVendorById } from "@/lib/data/vendors"
import type { ProductReview } from "@/lib/types"
import { cn, formatCurrency } from "@/lib/utils"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { openVendorChat } = useSupportChat()
  const { toast } = useToast()

  const [quantity, setQuantity] = useState(1)
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    product?.variants?.forEach((v) => {
      if (v.options[0]) initial[v.label] = v.options[0]
    })
    return initial
  })

  const [reviews, setReviews] = useState<ProductReview[]>(
    product?.reviews || [
      {
        id: "default-r1",
        author: "Sarah Jenkins",
        rating: 5,
        date: "2026-10-18",
        comment: "Super fast delivery and authentic packaging. Very happy with the quality!",
        verifiedPurchase: true,
      },
      {
        id: "default-r2",
        author: "Marcus Chen",
        rating: 4,
        date: "2026-09-29",
        comment: "Works exactly as described. Responsive seller and smooth checkout experience.",
        verifiedPurchase: true,
      },
    ]
  )
  const [reviewAuthor, setReviewAuthor] = useState("")
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState("")

  if (!product) {
    notFound()
  }

  const vendor = getVendorById(product.vendorId)
  const wishlisted = isWishlisted(product.id)
  const effectivePrice = product.isOnSale && product.salePrice ? product.salePrice : product.price
  const originalPrice =
    product.comparePrice && product.comparePrice > effectivePrice
      ? product.comparePrice
      : product.isOnSale && product.salePrice
        ? product.price
        : undefined
  const selectedVariantSummary = Object.entries(selectedOptions)
    .map(([k, v]) => `${k}: ${v}`)
    .join(" / ")

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!reviewAuthor.trim() || !reviewComment.trim()) return
    const newReview: ProductReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      date: new Date().toISOString().split("T")[0],
      comment: reviewComment.trim(),
      verifiedPurchase: true,
    }
    setReviews((prev) => [newReview, ...prev])
    setReviewAuthor("")
    setReviewComment("")
    toast({ title: "Review posted!", description: "Thank you for sharing your feedback." })
  }

  return (
    <div className="container py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href="/" className="hover:text-emerald-600">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="hover:text-emerald-600">
          Products
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/products?category=${product.categorySlug}`} className="hover:text-emerald-600">
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-slate-900">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
        {/* Gallery */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <ProductGallery images={product.images} name={product.name} />
          </div>
        </div>

        {/* Info & Purchase Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              {product.isNew && (
                <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">New Arrival</Badge>
              )}
              {originalPrice && (
                <Badge className="bg-rose-600 text-white hover:bg-rose-600">
                  Save {Math.round(((originalPrice - effectivePrice) / originalPrice) * 100)}%
                </Badge>
              )}
              <Badge variant="outline" className="text-slate-600">
                SKU: {product.sku}
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{product.name}</h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"
                    }`}
                  />
                ))}
                <span className="ml-1 font-semibold text-slate-900">{product.rating}</span>
                <span className="text-slate-500">({product.reviewCount} reviews)</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <span className={product.stock > 0 ? "font-medium text-emerald-600" : "font-medium text-rose-600"}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
              </span>
            </div>
          </div>

          {/* Price Block */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-1.5">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900">{formatCurrency(effectivePrice)}</span>
              {originalPrice && (
                <span className="text-base text-slate-400 line-through">{formatCurrency(originalPrice)}</span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              Or 4 interest-free payments of <strong>{formatCurrency(effectivePrice / 4)}</strong> • Extra 5% off with
              Instant Pay
            </p>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">{product.description}</p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-4">
              {product.variants.map((variant) => (
                <div key={variant.label} className="space-y-2">
                  <div className="text-sm font-semibold text-slate-800">
                    {variant.label}: <span className="font-normal text-slate-600">{selectedOptions[variant.label]}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {variant.options.map((opt) => {
                      const active = selectedOptions[variant.label] === opt
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedOptions((prev) => ({ ...prev, [variant.label]: opt }))}
                          className={cn(
                            "rounded-xl border px-3.5 py-2 text-xs font-semibold transition",
                            active
                              ? "border-emerald-600 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          )}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity + CTA Buttons */}
          <div className="space-y-4 pt-1">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-800">Quantity</span>
              <ProductQuantityInline
                quantity={quantity}
                onQuantityChange={setQuantity}
                max={Math.min(10, Math.max(1, product.stock))}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <AddToCartButton
                product={product}
                quantity={quantity}
                selectedVariant={selectedVariantSummary || undefined}
                className="flex-1 h-12 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-semibold"
              />
              <Button
                asChild
                size="lg"
                variant="secondary"
                disabled={product.stock <= 0}
                className="flex-1 h-12 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-semibold"
              >
                <Link
                  href={`/checkout?buyNow=${product.id}&qty=${quantity}${
                    selectedVariantSummary ? `&variant=${encodeURIComponent(selectedVariantSummary)}` : ""
                  }`}
                >
                  Buy Now
                </Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => {
                  const added = toggleWishlist(product.id)
                  toast({
                    title: added ? "Saved to wishlist" : "Removed from wishlist",
                    description: product.name,
                  })
                }}
                className={cn("h-12 w-12 shrink-0 rounded-xl", wishlisted && "border-rose-200 bg-rose-50 text-rose-600")}
              >
                <Heart className={cn("h-5 w-5", wishlisted && "fill-rose-500")} />
                <span className="sr-only">Toggle Wishlist</span>
              </Button>
            </div>
          </div>

          {/* Verified Multi-Vendor Seller Card */}
          {vendor && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border bg-slate-50">
                    <Image src={vendor.logo} alt={vendor.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/vendors/${vendor.slug}`}
                        className="truncate text-sm font-bold text-slate-900 hover:text-emerald-600"
                      >
                        {vendor.name}
                      </Link>
                      {vendor.verified && <BadgeCheck className="h-4 w-4 text-emerald-600 shrink-0" />}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-0.5 font-medium text-slate-700">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {vendor.rating}
                      </span>
                      <span>•</span>
                      <span>{vendor.shipOnTimeRate}% On-time shipping</span>
                      <span>•</span>
                      <span>Replies {vendor.responseTime.toLowerCase()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => openVendorChat(vendor, product.name)}
                  className="flex-1 gap-1.5 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat with Seller
                </Button>
                <Button asChild size="sm" variant="ghost" className="flex-1 gap-1.5 text-slate-700">
                  <Link href={`/vendors/${vendor.slug}`}>
                    <Store className="h-4 w-4" />
                    Visit Store
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {/* Buyer Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3">
              <Truck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span className="text-slate-600">Free shipping over $99</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3">
              <RotateCcw className="h-4 w-4 text-emerald-600 shrink-0" />
              <span className="text-slate-600">30-day easy returns</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span className="text-slate-600">Buyer Protection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs: Details, Specs, Reviews */}
      <Tabs defaultValue="features" className="mb-14">
        <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0 h-auto gap-6">
          <TabsTrigger
            value="features"
            className="rounded-none border-b-2 border-transparent px-1 py-3 font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent data-[state=active]:text-emerald-700 data-[state=active]:shadow-none"
          >
            Overview & Highlights
          </TabsTrigger>
          <TabsTrigger
            value="specifications"
            className="rounded-none border-b-2 border-transparent px-1 py-3 font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent data-[state=active]:text-emerald-700 data-[state=active]:shadow-none"
          >
            Specifications
          </TabsTrigger>
          <TabsTrigger
            value="reviews"
            className="rounded-none border-b-2 border-transparent px-1 py-3 font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent data-[state=active]:text-emerald-700 data-[state=active]:shadow-none"
          >
            Customer Reviews ({reviews.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="pt-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-5">
            <p className="text-sm leading-relaxed text-slate-600">{product.description}</p>
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3">Key Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="specifications" className="pt-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 text-sm">
              {[
                ["Brand", product.brand],
                ["Sold & Fulfilled By", vendor?.name || "Verified Seller"],
                ["SKU", product.sku],
                ["Category", product.category],
                ["Weight", `${product.weight} kg`],
                [
                  "Dimensions",
                  `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.length} cm`,
                ],
                ["Return Policy", vendor?.returnPolicy || "30-day hassle-free returns"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between border-b border-slate-100 py-2.5">
                  <span className="text-slate-500">{label}</span>
                  <span className="font-medium text-slate-900 text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="pt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-slate-900">{rev.author}</span>
                      {rev.verifiedPurchase && (
                        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 text-[10px]">
                          Verified Buyer
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {rev.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-4 h-fit"
            >
              <h3 className="font-bold text-slate-900">Write a Review</h3>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Your Name</label>
                <Input
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder="Alex Morgan"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" onClick={() => setReviewRating(n)}>
                      <Star
                        className={`h-5 w-5 ${n <= reviewRating ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Review</label>
                <Textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience with this product and vendor..."
                  rows={3}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-emerald-600 text-white hover:bg-emerald-700">
                Submit Review
              </Button>
            </form>
          </div>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">You May Also Like</h2>
        <RelatedProducts categoryId={product.categorySlug} currentProductId={product.id} />
      </section>
    </div>
  )
}
