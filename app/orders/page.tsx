"use client"

import Link from "next/link"
import Image from "next/image"
import { Package, Store, Truck, MessageCircle, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/cart/use-cart"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { formatCurrency, formatDateTime } from "@/lib/utils"

export default function OrdersPage() {
  const { orders } = useCart()
  const { openPlatformSupport, openVendorChat } = useSupportChat()

  return (
    <div className="container py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Orders & Tracking</h1>
          <p className="mt-1 text-sm text-slate-500">
            Track each vendor shipment separately with real-time Buyer Protection.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => openPlatformSupport("I need help tracking my order.")}
          className="gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 w-fit"
        >
          <MessageCircle className="h-4 w-4" />
          Need Order Help?
        </Button>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b bg-slate-50/80 px-6 py-4 text-sm">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <p className="text-xs text-slate-500">Order ID</p>
                    <p className="font-mono font-bold text-slate-900">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Placed On</p>
                    <p className="font-medium text-slate-800">{formatDateTime(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Total</p>
                    <p className="font-bold text-slate-900">{formatCurrency(order.total)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 capitalize">
                    {order.status}
                  </Badge>
                  {order.vendorOrders[0] && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        openVendorChat(
                          {
                            id: order.vendorOrders[0].vendorId,
                            name: order.vendorOrders[0].vendorName,
                            slug: order.vendorOrders[0].vendorSlug,
                          },
                          {
                            order: {
                              orderId: order.id,
                              trackingCode: order.vendorOrders[0].trackingCode,
                            },
                          },
                        )
                      }
                      className="text-xs text-emerald-700 hover:bg-emerald-50"
                    >
                      <MessageCircle className="mr-1 h-3.5 w-3.5" />
                      Message Seller
                    </Button>
                  )}
                </div>
              </div>

              {/* Per-Vendor Sub-Orders */}
              <div className="divide-y divide-slate-100">
                {order.vendorOrders.map((sub) => (
                  <div key={sub.subOrderId} className="p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <Link
                        href={`/vendors/${sub.vendorSlug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-emerald-600"
                      >
                        <Store className="h-4 w-4 text-emerald-600" />
                        {sub.vendorName}
                      </Link>
                      <div className="flex flex-wrap items-center gap-3 text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Truck className="h-3.5 w-3.5 text-emerald-600" />
                          Tracking: <strong className="font-mono text-slate-800">{sub.trackingCode}</strong>
                        </span>
                        <span>Est. {sub.estimatedDelivery}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            openVendorChat(
                              { id: sub.vendorId, name: sub.vendorName, slug: sub.vendorSlug },
                              { order: { orderId: order.id, trackingCode: sub.trackingCode } },
                            )
                          }
                          className="h-7 px-2.5 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        >
                          <MessageCircle className="mr-1 h-3 w-3" />
                          Message Seller
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {sub.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4">
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border bg-slate-50">
                            <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <Link
                              href={`/products/${item.slug}`}
                              className="text-sm font-semibold text-slate-900 hover:text-emerald-600 line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-slate-500">
                              Qty: {item.quantity} {item.selectedVariant ? `• ${item.selectedVariant}` : ""}
                            </p>
                          </div>
                          <div className="text-sm font-bold text-slate-900">
                            {formatCurrency(item.price * item.quantity)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Package className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">No orders yet</h2>
          <p className="mt-2 text-sm text-slate-500">
            Once you complete a purchase, all your multi-vendor shipments and tracking numbers will appear here.
          </p>
          <Button asChild className="mt-6 bg-emerald-600 text-white hover:bg-emerald-700">
            <Link href="/products">Start Shopping</Link>
          </Button>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Every order is covered by 30-Day Buyer Protection
          </p>
        </div>
      )}
    </div>
  )
}
