"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  Trash2,
  ShoppingBag,
  ArrowRight,
  Store,
  ShieldCheck,
  Tag,
  Truck,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/cart/use-cart"
import { useToast } from "@/components/ui/use-toast"
import { ProductQuantityInline } from "@/components/product/product-quantity-inline"
import CartLoading from "@/app/cart/loading"
import { formatCurrency } from "@/lib/utils"

const FREE_SHIPPING_THRESHOLD = 99

export default function CartPage() {
  const router = useRouter()
  const { toast } = useToast()
  const {
    items,
    itemsByVendor,
    removeItem,
    updateItemQuantity,
    clearCart,
    cartTotal,
    cartCount,
    promoCode,
    discountAmount,
    applyPromoCode,
    removePromoCode,
    isHydrated,
  } = useCart()

  const [couponInput, setCouponInput] = useState("")

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return
    const result = await applyPromoCode(couponInput)
    toast({
      title: result.success ? "Promo code applied" : "Promo code error",
      description: result.message,
      variant: result.success ? "default" : "destructive",
    })
    if (result.success) setCouponInput("")
  }

  const finalEstimatedTotal = Math.max(0, cartTotal - discountAmount)
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal)

  if (!isHydrated) {
    return <CartLoading />
  }

  if (items.length === 0) {
    return (
      <div className="container py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
          <p className="mt-2 text-sm text-slate-500">
            Explore products from our verified multi-vendor stores and add your favorites to the cart.
          </p>
          <Button asChild className="mt-6 bg-emerald-600 text-white hover:bg-emerald-700">
            <Link href="/products">Browse Marketplace</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Shopping Cart</h1>
          <p className="text-sm text-slate-500">
            {cartCount} {cartCount === 1 ? "item" : "items"} from {itemsByVendor.length}{" "}
            {itemsByVendor.length === 1 ? "verified store" : "verified stores"}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-rose-600 hover:text-rose-700 w-fit">
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Multi-Vendor Grouped Cart Items */}
        <div className="lg:col-span-2 space-y-5">
          {/* Free Shipping Banner */}
          <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 flex items-center gap-3 text-sm text-emerald-900">
            <Truck className="h-5 w-5 text-emerald-600 shrink-0" />
            {remainingForFreeShipping > 0 ? (
              <span>
                Add <strong>{formatCurrency(remainingForFreeShipping)}</strong> more to qualify for{" "}
                <strong>FREE standard shipping</strong>!
              </span>
            ) : (
              <span className="font-semibold">Congratulations! Your order qualifies for FREE standard shipping.</span>
            )}
          </div>

          {itemsByVendor.map((group) => (
            <div key={group.vendorId} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b bg-slate-50/80 px-5 py-3">
                <Link
                  href={`/vendors/${group.vendorSlug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 hover:text-emerald-600"
                >
                  <Store className="h-4 w-4 text-emerald-600" />
                  {group.vendorName}
                </Link>
                <span className="text-xs font-medium text-slate-500">
                  Vendor Subtotal: <strong className="text-slate-900">{formatCurrency(group.subtotal)}</strong>
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {group.items.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-slate-50">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-semibold text-slate-900 hover:text-emerald-600 line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      {item.selectedVariant && (
                        <p className="text-xs text-slate-500 mt-0.5">{item.selectedVariant}</p>
                      )}
                      <div className="mt-1 text-sm font-medium text-slate-600">
                        {formatCurrency(item.price)} each
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <ProductQuantityInline
                        quantity={item.quantity}
                        onQuantityChange={(qty) => updateItemQuantity(item.id, qty)}
                        max={10}
                      />
                      <div className="w-24 text-right font-bold text-slate-900">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Remove item</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <Button variant="outline" asChild>
              <Link href="/products">← Continue Shopping</Link>
            </Button>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

            {/* Promo Code */}
            <div className="space-y-2">
              <label htmlFor="coupon" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Promo Code
              </label>
              {promoCode ? (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm">
                  <span className="flex items-center gap-1.5 font-semibold text-emerald-700">
                    <Tag className="h-4 w-4" />
                    {promoCode}
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-emerald-700 hover:text-rose-600"
                    aria-label="Remove promo code"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    id="coupon"
                    placeholder="Try WELCOME10"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <Button variant="outline" onClick={handleApplyCoupon} disabled={!couponInput.trim()}>
                    Apply
                  </Button>
                </div>
              )}
              <div className="flex gap-1.5">
                <Badge variant="secondary" className="text-[10px]">
                  WELCOME10 (10% off)
                </Badge>
                <Badge variant="secondary" className="text-[10px]">
                  SAVE20 ($20 off $150+)
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal ({cartCount} items)</span>
                <span className="font-medium text-slate-900">{formatCurrency(cartTotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Promo Discount</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Shipping</span>
                <span className="font-medium text-emerald-600">
                  {cartTotal >= FREE_SHIPPING_THRESHOLD ? "FREE" : "Calculated at checkout"}
                </span>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between text-base font-bold text-slate-900">
              <span>Estimated Total</span>
              <span className="text-xl">{formatCurrency(finalEstimatedTotal)}</span>
            </div>

            <Button
              onClick={() => router.push("/checkout")}
              size="lg"
              className="w-full h-12 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-semibold"
            >
              Proceed to Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 flex items-start gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Your multi-vendor order is split seamlessly by seller and covered by E-Mart 30-Day Buyer Protection.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
