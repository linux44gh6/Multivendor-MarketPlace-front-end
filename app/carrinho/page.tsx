"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/components/cart/use-cart"
import { ProductQuantityInline } from "@/components/product/product-quantity-inline"
import { formatCurrency } from "@/lib/utils"

export default function CartPage() {
  const router = useRouter()
  const { items, removeItem, updateItemQuantity, clearCart, cartTotal } = useCart()
  const [couponCode, setCouponCode] = useState("")
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false)

  const handleQuantityChange = (productId: string, quantity: number) => {
    updateItemQuantity(productId, quantity)
  }

  const handleRemoveItem = (productId: string) => {
    removeItem(productId)
  }

  const handleApplyCoupon = () => {
    setIsApplyingCoupon(true)
    // Simulate API call
    setTimeout(() => {
      setIsApplyingCoupon(false)
      // Show toast or feedback
    }, 1000)
  }

  const handleCheckout = () => {
    router.push("/checkout")
  }

  if (items.length === 0) {
    return (
      <div className="container py-12">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">It looks like you haven't added any products to your cart yet.</p>
          <Button asChild>
            <Link href="/products">Continue Shopping..</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border shadow-sm">
            <div className="p-4 border-b">
              <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>
            </div>

            {items.map((item) => (
              <div key={item.id} className="p-4 border-b">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative h-16 w-16 rounded-md overflow-hidden border">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="font-medium">
                          <Link href={`/products/${item.slug}`} className="hover:underline">
                            {item.name}
                          </Link>
                        </h3>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-sm text-red-500 flex items-center mt-1"
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">{formatCurrency(item.price)}</div>
                  <div className="col-span-2 flex justify-center">
                    <ProductQuantityInline
                      quantity={item.quantity}
                      onQuantityChange={(quantity) => handleQuantityChange(item.id, quantity)}
                      max={10}
                    />
                  </div>
                  <div className="col-span-2 text-right font-medium">{formatCurrency(item.price * item.quantity)}</div>
                </div>
              </div>
            ))}

            <div className="p-4 flex justify-between items-center">
              <Button variant="outline" asChild>
                <Link href="/products">Continue Shopping</Link>
              </Button>
              <Button variant="ghost" onClick={clearCart}>
                Clear Cart
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border shadow-sm p-4 space-y-4">
            <h2 className="font-bold text-lg">Order Summary</h2>
            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>

            <div className="pt-2">
              <Button onClick={handleCheckout} className="w-full" size="lg">
                Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <Separator />

            <div>
              <label htmlFor="coupon" className="text-sm font-medium">
                Discount Coupon
              </label>
              <div className="flex mt-1">
                <Input
                  id="coupon"
                  placeholder="Enter your coupon"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="rounded-r-none"
                />
                <Button
                  onClick={handleApplyCoupon}
                  disabled={!couponCode || isApplyingCoupon}
                  className="rounded-l-none"
                >
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
