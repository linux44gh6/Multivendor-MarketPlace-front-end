"use client"

import Link from "next/link"
import Image from "next/image"
import { ShoppingCart, Trash2, Store, ShieldCheck, Truck, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useCart } from "@/components/cart/use-cart"
import { ProductQuantityInline } from "@/components/product/product-quantity-inline"
import { formatCurrency } from "@/lib/utils"

interface CartSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const FREE_SHIPPING_THRESHOLD = 99

export function CartSheet({ open, onOpenChange }: CartSheetProps) {
  const { items, itemsByVendor, removeItem, updateItemQuantity, cartTotal, cartCount } = useCart()
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal)
  const progress = Math.min(100, (cartTotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader className="space-y-2 pr-6">
          <SheetTitle className="flex items-center gap-2 text-lg">
            <ShoppingCart className="h-5 w-5 text-emerald-600" />
            Shopping Cart
            {cartCount > 0 && (
              <span className="ml-auto text-sm font-medium text-muted-foreground">
                {cartCount} {cartCount === 1 ? "item" : "items"}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length > 0 ? (
          <>
            {/* Free Shipping Progress */}
            <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
                <Truck className="h-4 w-4 text-emerald-600 shrink-0" />
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add <strong className="font-bold">{formatCurrency(remainingForFreeShipping)}</strong> more for{" "}
                    <strong>FREE standard shipping</strong>
                  </span>
                ) : (
                  <span className="font-semibold">You unlocked FREE standard shipping!</span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-emerald-200/70">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items Grouped by Vendor */}
            <div className="flex-1 overflow-y-auto py-4 space-y-5">
              {itemsByVendor.map((group) => (
                <div key={group.vendorId} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <Link
                      href={`/vendors/${group.vendorSlug}`}
                      onClick={() => onOpenChange(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-600"
                    >
                      <Store className="h-3.5 w-3.5 text-emerald-600" />
                      {group.vendorName}
                    </Link>
                    <span className="text-xs text-muted-foreground">
                      Subtotal: {formatCurrency(group.subtotal)}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {group.items.map((item) => (
                      <div key={item.id} className="flex items-start gap-3">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-slate-50">
                          <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.slug}`}
                              className="line-clamp-1 text-sm font-medium text-slate-900 hover:text-emerald-600"
                              onClick={() => onOpenChange(false)}
                            >
                              {item.name}
                            </Link>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 shrink-0 text-slate-400 hover:text-rose-600"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Remove</span>
                            </Button>
                          </div>
                          {item.selectedVariant && (
                            <p className="text-xs text-muted-foreground">{item.selectedVariant}</p>
                          )}
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <ProductQuantityInline
                              quantity={item.quantity}
                              onQuantityChange={(quantity) => updateItemQuantity(item.id, quantity)}
                              max={10}
                              size="sm"
                            />
                            <div className="text-sm font-semibold text-slate-900">
                              {formatCurrency(item.price * item.quantity)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <Separator />
              <div className="space-y-1">
                <div className="flex items-center justify-between text-base">
                  <span className="font-semibold text-slate-700">Estimated Total</span>
                  <span className="text-lg font-bold text-slate-900">{formatCurrency(cartTotal)}</span>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Protected by E-Mart 30-Day Buyer Protection
                </p>
              </div>
              <SheetFooter className="flex flex-col gap-2 sm:flex-row">
                <Button
                  variant="outline"
                  className="w-full"
                  asChild
                  onClick={() => onOpenChange(false)}
                >
                  <Link href="/cart">View Full Cart</Link>
                </Button>
                <Button
                  className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
                  asChild
                  onClick={() => onOpenChange(false)}
                >
                  <Link href="/checkout">
                    Checkout <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
              </SheetFooter>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center space-y-3 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <ShoppingCart className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Your cart is empty</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Discover curated products from our verified multi-vendor stores.
              </p>
            </div>
            <Button
              className="mt-4 bg-emerald-600 text-white hover:bg-emerald-700"
              asChild
              onClick={() => onOpenChange(false)}
            >
              <Link href="/products">Start Shopping</Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
