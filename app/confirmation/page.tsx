"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, Package, Store, ShieldCheck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/cart/use-cart"
import { formatCurrency } from "@/lib/utils"

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")
  const { orders } = useCart()

  const order = orders.find((o) => o.id === orderId) || orders[0]

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Order Confirmed!</h1>
          <p className="mt-2 text-sm text-slate-500">
            Thank you for shopping with E-Mart. Your order has been confirmed and routed to each verified vendor.
          </p>
          {order && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-xs font-semibold text-slate-700">
              Order ID: <span className="font-mono text-emerald-700">{order.id}</span>
            </div>
          )}
        </div>

        {order && (
          <div className="mt-8 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Vendor Shipments ({order.vendorOrders.length})
            </h2>
            {order.vendorOrders.map((sub) => (
              <div key={sub.subOrderId} className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Store className="h-4 w-4 text-emerald-600" />
                    {sub.vendorName}
                  </span>
                  <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">Confirmed</Badge>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>Tracking: <strong className="font-mono">{sub.trackingCode}</strong></span>
                  <span>Est. Delivery: <strong>{sub.estimatedDelivery}</strong></span>
                </div>
                <div className="text-xs text-slate-500 pt-1">
                  {sub.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between rounded-2xl bg-slate-900 px-5 py-4 text-white">
              <span className="text-sm font-medium text-slate-300">Total Paid</span>
              <span className="text-xl font-extrabold">{formatCurrency(order.total)}</span>
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-50 p-3.5 text-xs text-emerald-800">
          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Protected by E-Mart 30-Day Buyer Protection. Need help? Use the 24/7 Support Chat anytime.</span>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Button asChild size="lg" className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700">
            <Link href="/orders">
              <Package className="mr-2 h-4 w-4" />
              Track My Orders
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="flex-1">
            <Link href="/products">
              Continue Shopping <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="container py-12 text-center text-sm text-slate-500">Loading order details...</div>}>
      <ConfirmationContent />
    </Suspense>
  )
}
