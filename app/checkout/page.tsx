"use client"

import type React from "react"
import { Suspense, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ChevronLeft,
  CreditCard,
  QrCode,
  Banknote,
  ShieldCheck,
  Lock,
  Store,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { useCart } from "@/components/cart/use-cart"
import { useAuth } from "@/components/auth/auth-provider"
import { useNotifications } from "@/components/notifications/notification-provider"
import { CreditCardForm } from "@/components/checkout/credit-card-form"
import { PixPayment } from "@/components/checkout/pix-payment"
import CheckoutLoading from "@/app/checkout/loading"
import { marketplaceApi } from "@/lib/api"
import type { CartItem, Product, VendorCartGroup } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

function CheckoutContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const { user } = useAuth()
  const { addNotification } = useNotifications()
  const { items: cartItems, promoCode, discountAmount, applyPromoCode, removePromoCode, clearCart, saveOrder, isHydrated } = useCart()
  const [checkoutCoupon, setCheckoutCoupon] = useState("")
  const [applyingCoupon, setApplyingCoupon] = useState(false)

  const buyNowId = searchParams.get("buyNow")
  const buyNowQty = Math.max(1, Number(searchParams.get("qty") || 1))
  const buyNowVariant = searchParams.get("variant") || undefined

  const [buyNowProduct, setBuyNowProduct] = useState<Product | null>(null)
  const [loadingBuyNow, setLoadingBuyNow] = useState(Boolean(buyNowId))

  useEffect(() => {
    if (!buyNowId) {
      setLoadingBuyNow(false)
      return
    }
    setLoadingBuyNow(true)
    marketplaceApi
      .fetchProductBySlug(buyNowId)
      .then((prod) => setBuyNowProduct(prod || null))
      .catch(() => setBuyNowProduct(null))
      .finally(() => setLoadingBuyNow(false))
  }, [buyNowId])

  const checkoutItems = useMemo<CartItem[]>(() => {
    if (buyNowId && buyNowProduct) {
      const price =
        buyNowProduct.isOnSale && buyNowProduct.salePrice
          ? buyNowProduct.salePrice
          : buyNowProduct.price
      return [
        {
          id: `${buyNowProduct.id}-buynow`,
          productId: buyNowProduct.id,
          name: buyNowProduct.name,
          price,
          quantity: buyNowQty,
          image: buyNowProduct.images[0],
          slug: buyNowProduct.slug,
          vendorId: buyNowProduct.vendorId,
          vendorName: buyNowProduct.vendorName || buyNowProduct.brand || "Verified Seller",
          vendorSlug: buyNowProduct.vendorSlug || "",
          selectedVariant: buyNowVariant,
        },
      ]
    }
    return cartItems
  }, [buyNowId, buyNowProduct, buyNowQty, buyNowVariant, cartItems])

  const groupedByVendor = useMemo<VendorCartGroup[]>(() => {
    const map = new Map<string, VendorCartGroup>()
    for (const item of checkoutItems) {
      const existing = map.get(item.vendorId)
      if (existing) {
        existing.items.push(item)
        existing.subtotal += item.price * item.quantity
      } else {
        map.set(item.vendorId, {
          vendorId: item.vendorId,
          vendorName: item.vendorName,
          vendorSlug: item.vendorSlug,
          items: [item],
          subtotal: item.price * item.quantity,
        })
      }
    }
    return Array.from(map.values())
  }, [checkoutItems])

  const [fullName, setFullName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [phone, setPhone] = useState(user?.phone || "")
  const [street, setStreet] = useState("")
  const [city, setCity] = useState("")
  const [stateRegion, setStateRegion] = useState("")
  const [postalCode, setPostalCode] = useState("")
  const [country, setCountry] = useState("Bangladesh")

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard")
  const [paymentMethod, setPaymentMethod] = useState("sslcommerz")
  const [isProcessing, setIsProcessing] = useState(false)

  const paymentStatusParam = searchParams.get("payment")
  useEffect(() => {
    if (paymentStatusParam === "failed") {
      toast({
        title: "Payment failed",
        description: "Your SSLCommerz payment did not complete. Your stock was restored — please try again.",
        variant: "destructive",
      })
    } else if (paymentStatusParam === "cancelled") {
      toast({
        title: "Payment cancelled",
        description: "You cancelled the SSLCommerz checkout. You can try again anytime.",
      })
    }
  }, [paymentStatusParam, toast])

  const subtotal = checkoutItems.reduce((s, i) => s + i.price * i.quantity, 0)
  const appliedDiscount = discountAmount
  const shippingCost =
    shippingMethod === "express" ? 14.99 * groupedByVendor.length : subtotal >= 99 ? 0 : 6.99 * groupedByVendor.length
  const instantPaySavings = paymentMethod === "instant-pay" ? Number(((subtotal + shippingCost - appliedDiscount) * 0.05).toFixed(2)) : 0
  const grandTotal = Math.max(0, subtotal + shippingCost - appliedDiscount - instantPaySavings)

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim() || !street.trim() || !city.trim()) {
      toast({
        title: "Missing required details",
        description: "Please complete your contact and shipping address fields.",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)
    try {
      const addressPayload = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || "01711111111",
        street: street.trim(),
        city: city.trim(),
        state: stateRegion.trim() || city.trim(),
        postalCode: postalCode.trim() || "1000",
        country: country.trim() || "Bangladesh",
      }

      if (paymentMethod === "sslcommerz") {
        const result = await marketplaceApi.initSslcommerzPayment({
          items: checkoutItems,
          address: addressPayload,
          shippingMethod,
          discount: appliedDiscount,
          promoCode: promoCode || undefined,
          customerId: user?.id,
        })
        saveOrder(result.order)
        if (!buyNowId) clearCart()
        toast({
          title: "Redirecting to SSLCommerz...",
          description: `Transaction ${result.tranId} initialized. Complete payment securely.`,
        })
        window.location.href = result.gatewayUrl
        return
      }

      const resolvedPaymentMethod =
        paymentMethod === "cod"
          ? "Cash on Delivery (COD)"
          : paymentMethod === "credit-card"
            ? "Credit / Debit Card"
            : paymentMethod === "instant-pay"
              ? "Instant Pay"
              : paymentMethod

      const order = await marketplaceApi.createMultiVendorOrder({
        items: checkoutItems,
        address: addressPayload,
        paymentMethod: resolvedPaymentMethod,
        shippingMethod,
        discount: appliedDiscount + instantPaySavings,
        promoCode: promoCode || undefined,
      })

      saveOrder(order)
      if (!buyNowId) clearCart()

      addNotification({
        type: "order",
        title: `Order ${order.id} confirmed!`,
        message: `Your order of ${formatCurrency(order.total)} was routed to ${order.vendorOrders.length} verified store(s).`,
        href: "/orders",
      })

      toast({
        title: "Order confirmed!",
        description: `Order ${order.id} has been sent to ${order.vendorOrders.length} verified seller(s).`,
      })
      router.push(`/confirmation?orderId=${order.id}`)
    } catch (err) {
      toast({
        title: "Checkout failed",
        description:
          err instanceof Error
            ? err.message
            : "Please try again or contact our 24/7 support chat.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  if ((!isHydrated && !buyNowId) || loadingBuyNow) {
    return <CheckoutLoading />
  }

  if (checkoutItems.length === 0) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="mt-2 text-sm text-slate-500">Add items to your cart before checking out.</p>
        <Button asChild className="mt-5 bg-emerald-600 text-white hover:bg-emerald-700">
          <Link href="/products">Shop Marketplace</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/cart">
              <ChevronLeft className="mr-1 h-4 w-4" />
              Back to Cart
            </Link>
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">Secure Multi-Vendor Checkout</h1>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <Lock className="h-3.5 w-3.5" />
          256-Bit SSL Encrypted
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Info */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">1. Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Morgan"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  required
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="phone">Phone Number (for delivery updates)</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">2. Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="street">Street Address & Apt *</Label>
                <Input
                  id="street"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="742 Evergreen Terrace, Apt 4B"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="city">City *</Label>
                <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Austin" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="state">State / Province *</Label>
                <Input
                  id="state"
                  value={stateRegion}
                  onChange={(e) => setStateRegion(e.target.value)}
                  placeholder="TX"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="postalCode">ZIP / Postal Code *</Label>
                <Input
                  id="postalCode"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="78701"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="country">Country</Label>
                <Input id="country" value={country} onChange={(e) => setCountry(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Delivery Method */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">3. Delivery Speed</h2>
            <RadioGroup
              value={shippingMethod}
              onValueChange={(v) => setShippingMethod(v as "standard" | "express")}
              className="space-y-3"
            >
              <label
                htmlFor="standard"
                className="flex items-center justify-between rounded-xl border p-4 cursor-pointer hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="standard" id="standard" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Standard Tracked Delivery</p>
                    <p className="text-xs text-slate-500">3–5 business days • Free over $99</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-emerald-600">
                  {subtotal >= 99 ? "FREE" : formatCurrency(6.99 * groupedByVendor.length)}
                </span>
              </label>

              <label
                htmlFor="express"
                className="flex items-center justify-between rounded-xl border p-4 cursor-pointer hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="express" id="express" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Express Priority Courier</p>
                    <p className="text-xs text-slate-500">1–2 business days per vendor shipment</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-900">
                  {formatCurrency(14.99 * groupedByVendor.length)}
                </span>
              </label>
            </RadioGroup>
          </div>

          {/* Payment */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">4. Payment Method</h2>
            <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
              <TabsList className="grid grid-cols-2 sm:grid-cols-4 h-auto gap-1 p-1 mb-5">
                <TabsTrigger value="sslcommerz" className="gap-1.5 py-2 text-xs font-semibold">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> SSLCommerz
                </TabsTrigger>
                <TabsTrigger value="credit-card" className="gap-1.5 py-2 text-xs">
                  <CreditCard className="h-4 w-4" /> Card
                </TabsTrigger>
                <TabsTrigger value="instant-pay" className="gap-1.5 py-2 text-xs">
                  <QrCode className="h-4 w-4" /> Instant Pay (-5%)
                </TabsTrigger>
                <TabsTrigger value="cod" className="gap-1.5 py-2 text-xs">
                  <Banknote className="h-4 w-4" /> Cash on Delivery
                </TabsTrigger>
              </TabsList>

              <TabsContent value="sslcommerz">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2 text-sm text-emerald-950">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <ShieldCheck className="h-4 w-4" />
                    Pay Securely via SSLCommerz (BDT)
                  </div>
                  <p className="text-xs text-emerald-900/80 leading-relaxed">
                    Supports <strong>bKash, Nagad, Rocket, Upay, Visa, Mastercard, Amex &amp; Internet Banking</strong>.
                    You will be redirected to SSLCommerz&apos;s encrypted payment page to complete your order of{" "}
                    <strong>{formatCurrency(grandTotal)}</strong>.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="credit-card">
                <CreditCardForm amount={grandTotal} />
              </TabsContent>
              <TabsContent value="instant-pay">
                <PixPayment amount={grandTotal} />
              </TabsContent>
              <TabsContent value="cod">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5 text-sm text-emerald-950">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <Banknote className="h-4 w-4" />
                    Cash on Delivery (No Upfront Payment)
                  </div>
                  <p className="text-xs text-emerald-900/80 leading-relaxed">
                    Click <strong>Confirm Order</strong> below to place your order immediately. Pay{" "}
                    <strong>{formatCurrency(grandTotal)}</strong> in cash when your parcel arrives at your doorstep.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Right: Multi-Vendor Shipment Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Fulfilled across {groupedByVendor.length}{" "}
                {groupedByVendor.length === 1 ? "verified store" : "verified stores"}
              </p>
            </div>

            <div className="max-h-80 overflow-y-auto space-y-4 pr-1">
              {groupedByVendor.map((group) => (
                <div key={group.vendorId} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Store className="h-3.5 w-3.5 text-emerald-600" />
                    {group.vendorName}
                  </div>
                  {group.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border bg-white">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-900">{item.name}</p>
                        <p className="text-[11px] text-slate-500">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <Separator />

            {/* Vendor / Platform Coupon Code */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-slate-600">Coupon / Promo Code</Label>
              {promoCode ? (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs">
                  <span className="font-bold text-emerald-800">{promoCode} applied</span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-rose-600 font-semibold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    value={checkoutCoupon}
                    onChange={(e) => setCheckoutCoupon(e.target.value)}
                    placeholder="Enter vendor coupon code"
                    className="h-9 text-xs uppercase"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={applyingCoupon || !checkoutCoupon.trim()}
                    onClick={async () => {
                      setApplyingCoupon(true)
                      const res = await applyPromoCode(checkoutCoupon, checkoutItems)
                      setApplyingCoupon(false)
                      toast({
                        title: res.success ? "Coupon applied!" : "Coupon invalid",
                        description: res.message,
                        variant: res.success ? "default" : "destructive",
                      })
                      if (res.success) setCheckoutCoupon("")
                    }}
                  >
                    {applyingCoupon ? "..." : "Apply"}
                  </Button>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-medium">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Shipping</span>
                <span className="font-medium text-emerald-600">
                  {shippingCost === 0 ? "FREE" : formatCurrency(shippingCost)}
                </span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Promo Discount</span>
                  <span>-{formatCurrency(appliedDiscount)}</span>
                </div>
              )}
              {instantPaySavings > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Instant Pay Discount (5%)</span>
                  <span>-{formatCurrency(instantPaySavings)}</span>
                </div>
              )}
            </div>

            <Separator />

            <div className="flex justify-between text-lg font-extrabold text-slate-900">
              <span>Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isProcessing}
              className="w-full h-12 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-semibold"
            >
              {isProcessing
                ? paymentMethod === "sslcommerz"
                  ? "Connecting to SSLCommerz..."
                  : "Confirming Order..."
                : paymentMethod === "cod"
                  ? "Confirm Order"
                  : paymentMethod === "sslcommerz"
                    ? `Pay ${formatCurrency(grandTotal)} via SSLCommerz`
                    : `Pay ${formatCurrency(grandTotal)}`}
            </Button>

            <div className="flex items-start gap-2 rounded-xl bg-emerald-50/70 p-3 text-xs text-emerald-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                100% Buyer Protection: Funds are safeguarded until each vendor confirms shipment.
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <CheckoutContent />
    </Suspense>
  )
}
