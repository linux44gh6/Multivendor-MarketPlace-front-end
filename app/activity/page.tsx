"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Activity,
  Package,
  Heart,
  MessageCircle,
  ShoppingCart,
  ShieldCheck,
  Store,
  Truck,
  CheckCircle2,
  Clock,
  ArrowRight,
  CreditCard,
  Sparkles,
  UserCheck,
  Headphones,
  KeyRound,
  Bell,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/components/auth/auth-provider"
import { useCart } from "@/components/cart/use-cart"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { useNotifications } from "@/components/notifications/notification-provider"
import { ProductCard } from "@/components/product/product-card"
import { EmptyState } from "@/components/common/empty-state"
import { AuthDialog } from "@/components/auth/auth-dialog"
import { PasswordResetSection } from "@/components/auth/password-reset-section"
import { getProducts } from "@/lib/data/products"
import { formatCurrency, formatDateTime } from "@/lib/utils"

const allProducts = getProducts()

interface ActivityEvent {
  id: string
  category: "order" | "chat" | "wishlist" | "cart" | "account"
  title: string
  description: string
  timestamp: string
  badge: string
  href?: string
  actionLabel?: string
  onAction?: () => void
}

export default function UserActivityPage() {
  const { user, isAuthenticated } = useAuth()
  const { orders, items: cartItems, cartTotal } = useCart()
  const { wishlistIds } = useWishlist()
  const { threads, openPlatformSupport, setActiveThreadId, setIsOpen } = useSupportChat()
  const { notifications, unreadCount, markAllAsRead } = useNotifications()

  const [authOpen, setAuthOpen] = useState(false)
  const [timelineFilter, setTimelineFilter] = useState<"all" | "order" | "chat" | "wishlist" | "cart">("all")

  const wishlistProducts = useMemo(
    () => allProducts.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  )

  const totalSpent = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0),
    [orders]
  )

  const totalMessages = useMemo(
    () => threads.reduce((sum, t) => sum + t.messages.length, 0),
    [threads]
  )

  const openThread = (threadId: string) => {
    setActiveThreadId(threadId)
    setIsOpen(true)
  }

  const timelineEvents = useMemo<ActivityEvent[]>(() => {
    const events: ActivityEvent[] = []

    // 1. Order & Vendor Shipment events
    for (const order of orders) {
      events.push({
        id: `ord-${order.id}`,
        category: "order",
        title: `Order ${order.id} placed across ${order.vendorOrders.length} store${
          order.vendorOrders.length > 1 ? "s" : ""
        }`,
        description: `Total ${formatCurrency(order.total)} • ${order.vendorOrders
          .map((v) => `${v.vendorName} (${v.trackingCode})`)
          .join(", ")}`,
        timestamp: order.createdAt,
        badge: order.status,
        href: "/orders",
        actionLabel: "Track Order",
      })
    }

    // 2. Support & Vendor Chat events
    for (const thread of threads) {
      const lastMsg = thread.messages[thread.messages.length - 1]
      if (lastMsg) {
        events.push({
          id: `chat-${thread.id}`,
          category: "chat",
          title: thread.type === "vendor" ? `Vendor Chat: ${thread.title}` : "E-Mart 24/7 Support Desk",
          description: `${lastMsg.senderName}: "${lastMsg.text.slice(0, 110)}${
            lastMsg.text.length > 110 ? "..." : ""
          }"`,
          timestamp: lastMsg.timestamp,
          badge: thread.type === "vendor" ? "Vendor" : "Support",
          actionLabel: "Open Chat",
          onAction: () => openThread(thread.id),
        })
      }
    }

    // 3. Cart activity
    if (cartItems.length > 0) {
      events.push({
        id: "cart-active",
        category: "cart",
        title: `${cartItems.reduce((c, i) => c + i.quantity, 0)} item(s) waiting in your cart`,
        description: `Current cart subtotal: ${formatCurrency(cartTotal)}. Ready for unified multi-vendor checkout.`,
        timestamp: new Date().toISOString(),
        badge: "In Cart",
        href: "/cart",
        actionLabel: "Go to Cart",
      })
    }

    // 4. Wishlist activity
    if (wishlistProducts.length > 0) {
      events.push({
        id: "wishlist-active",
        category: "wishlist",
        title: `${wishlistProducts.length} favorite product${wishlistProducts.length > 1 ? "s" : ""} saved`,
        description: wishlistProducts
          .slice(0, 3)
          .map((p) => p.name)
          .join(" • "),
        timestamp: new Date().toISOString(),
        badge: "Wishlist",
        href: "/wishlist",
        actionLabel: "View Saved",
      })
    }

    // 5. Account security event
    if (user) {
      events.push({
        id: "account-verified",
        category: "account",
        title: "Signed in to E-Mart Buyer Account",
        description: `Authenticated as ${user.email} with 30-Day Buyer Protection active.`,
        timestamp: user.createdAt,
        badge: "Verified",
        href: "/account",
        actionLabel: "Account Settings",
      })
    }

    return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  }, [orders, threads, cartItems, cartTotal, wishlistProducts, user])

  const filteredEvents = useMemo(() => {
    if (timelineFilter === "all") return timelineEvents
    return timelineEvents.filter((e) => e.category === timelineFilter)
  }, [timelineEvents, timelineFilter])

  const getCategoryStyle = (category: ActivityEvent["category"]) => {
    switch (category) {
      case "order":
        return {
          icon: Package,
          iconBg: "bg-emerald-100 text-emerald-700",
          badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
        }
      case "chat":
        return {
          icon: MessageCircle,
          iconBg: "bg-indigo-100 text-indigo-700",
          badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
        }
      case "wishlist":
        return {
          icon: Heart,
          iconBg: "bg-rose-100 text-rose-600",
          badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
        }
      case "cart":
        return {
          icon: ShoppingCart,
          iconBg: "bg-amber-100 text-amber-700",
          badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
        }
      default:
        return {
          icon: UserCheck,
          iconBg: "bg-teal-100 text-teal-700",
          badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
        }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100/70 via-white to-teal-50/40 py-8">
      <div className="container space-y-8">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-teal-950 to-indigo-950 p-7 sm:p-10 text-white shadow-xl">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-xl font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25">
                {user ? user.name.charAt(0).toUpperCase() : <Activity className="h-7 w-7" />}
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Personal Activity Center
                </div>
                <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {isAuthenticated && user ? `Welcome back, ${user.name}` : "Your Shopping Activity"}
                </h1>
                <p className="mt-1 max-w-xl text-sm text-slate-300">
                  Track all your multi-vendor orders, shipment updates, saved wishlist items, and direct vendor &
                  support conversations from one clean dashboard.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!isAuthenticated && (
                <Button
                  onClick={() => setAuthOpen(true)}
                  className="bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-semibold"
                >
                  Sign In to Sync
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => openPlatformSupport()}
                className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white gap-2"
              >
                <Headphones className="h-4 w-4 text-emerald-300" />
                Live Support
              </Button>
              <Button asChild className="bg-white text-slate-900 hover:bg-slate-100 font-semibold">
                <Link href="/products">
                  Shop More <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Live Logged-in Notification Banner */}
        {isAuthenticated && notifications.length > 0 && (
          <section className="rounded-2xl border border-indigo-200/70 bg-gradient-to-r from-indigo-50/80 via-white to-teal-50/80 p-4 sm:p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                  <Bell className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-900">{notifications[0].title}</h2>
                    {unreadCount > 0 && (
                      <Badge className="bg-indigo-600 text-white hover:bg-indigo-600 text-[10px]">
                        {unreadCount} unread
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{notifications[0].message}</p>
                </div>
              </div>
              {unreadCount > 0 && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={markAllAsRead}
                  className="shrink-0 border-indigo-200 text-indigo-700 hover:bg-indigo-50 text-xs"
                >
                  Mark all read
                </Button>
              )}
            </div>
          </section>
        )}

        {/* Color-Coded Summary Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/90 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Total Orders</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <Package className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-extrabold text-slate-900">{orders.length}</div>
            <p className="mt-1 text-xs text-slate-500">Multi-vendor tracked shipments</p>
          </div>

          <div className="rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50/90 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">Total Spent</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <CreditCard className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-extrabold text-slate-900">{formatCurrency(totalSpent)}</div>
            <p className="mt-1 text-xs text-slate-500">100% Buyer Protected</p>
          </div>

          <div className="rounded-2xl border border-rose-200/70 bg-gradient-to-br from-rose-50/90 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-700">Saved Wishlist</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500 text-white shadow-sm">
                <Heart className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-extrabold text-slate-900">{wishlistProducts.length}</div>
            <p className="mt-1 text-xs text-slate-500">Products bookmarked</p>
          </div>

          <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/90 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">Conversations</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                <MessageCircle className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-extrabold text-slate-900">{threads.length}</div>
            <p className="mt-1 text-xs text-slate-500">{totalMessages} total messages</p>
          </div>
        </section>

        {/* Interactive Activity Tabs */}
        <Tabs defaultValue="timeline" className="space-y-6">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm">
            <TabsTrigger
              value="timeline"
              className="rounded-xl px-4 py-2 text-sm font-semibold data-[state=active]:bg-slate-900 data-[state=active]:text-white"
            >
              <Activity className="mr-2 h-4 w-4" />
              Activity Timeline ({timelineEvents.length})
            </TabsTrigger>
            <TabsTrigger
              value="orders"
              className="rounded-xl px-4 py-2 text-sm font-semibold data-[state=active]:bg-emerald-600 data-[state=active]:text-white"
            >
              <Package className="mr-2 h-4 w-4" />
              Orders & Shipments ({orders.length})
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="rounded-xl px-4 py-2 text-sm font-semibold data-[state=active]:bg-rose-600 data-[state=active]:text-white"
            >
              <Heart className="mr-2 h-4 w-4" />
              Wishlist & Cart ({wishlistProducts.length + cartItems.length})
            </TabsTrigger>
            <TabsTrigger
              value="chats"
              className="rounded-xl px-4 py-2 text-sm font-semibold data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Vendor & Support Chats ({threads.length})
            </TabsTrigger>
            <TabsTrigger
              value="security"
              className="rounded-xl px-4 py-2 text-sm font-semibold data-[state=active]:bg-teal-600 data-[state=active]:text-white"
            >
              <KeyRound className="mr-2 h-4 w-4" />
              Password & Security
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Unified Chronological Timeline */}
          <TabsContent value="timeline" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["all", "All Activity"],
                    ["order", "Orders"],
                    ["chat", "Chats"],
                    ["wishlist", "Wishlist"],
                    ["cart", "Cart"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTimelineFilter(key)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      timelineFilter === key
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                Live synced with your session
              </span>
            </div>

            {filteredEvents.length > 0 ? (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                  {filteredEvents.map((event) => {
                    const style = getCategoryStyle(event.category)
                    const Icon = style.icon
                    return (
                      <div key={event.id} className="relative flex items-start gap-4 pl-1">
                        <div
                          className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ring-4 ring-white`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="flex-1 rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition hover:border-slate-200 hover:bg-white">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-bold text-slate-900">{event.title}</h3>
                              <Badge variant="outline" className={`text-[10px] capitalize ${style.badgeBg}`}>
                                {event.badge}
                              </Badge>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                              <Clock className="h-3 w-3" />
                              {formatDateTime(event.timestamp)}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{event.description}</p>
                          {event.actionLabel && (
                            <div className="mt-3">
                              {event.href ? (
                                <Button asChild size="sm" variant="outline" className="h-8 text-xs font-semibold">
                                  <Link href={event.href}>
                                    {event.actionLabel} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                  </Link>
                                </Button>
                              ) : (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={event.onAction}
                                  className="h-8 text-xs font-semibold border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                                >
                                  {event.actionLabel} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={Activity}
                title="No activity in this filter yet"
                description="Explore verified products, save favorites, or place an order to see your live activity timeline."
                actionLabel="Explore Marketplace"
                actionHref="/products"
              />
            )}
          </TabsContent>

          {/* TAB 2: Orders & Multi-Vendor Shipments */}
          <TabsContent value="orders" className="space-y-5">
            {orders.length > 0 ? (
              <div className="space-y-5">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b bg-slate-50/80 px-6 py-4">
                      <div className="flex flex-wrap items-center gap-6 text-sm">
                        <div>
                          <span className="text-xs text-slate-500 block">Order ID</span>
                          <span className="font-mono font-bold text-slate-900">{order.id}</span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 block">Date</span>
                          <span className="font-medium text-slate-800">{formatDateTime(order.createdAt)}</span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 block">Total</span>
                          <span className="font-bold text-emerald-700">{formatCurrency(order.total)}</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openPlatformSupport(`Checking status for order ${order.id}`)}
                        className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs"
                      >
                        <MessageCircle className="mr-1.5 h-3.5 w-3.5" />
                        Order Help
                      </Button>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {order.vendorOrders.map((sub) => (
                        <div key={sub.subOrderId} className="p-6 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Link
                              href={`/vendors/${sub.vendorSlug}`}
                              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-emerald-600"
                            >
                              <Store className="h-4 w-4 text-emerald-600" />
                              {sub.vendorName}
                            </Link>
                            <div className="flex items-center gap-3 text-xs text-slate-600">
                              <span className="inline-flex items-center gap-1">
                                <Truck className="h-3.5 w-3.5 text-emerald-600" />
                                <strong className="font-mono">{sub.trackingCode}</strong>
                              </span>
                              <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 capitalize">
                                {sub.status}
                              </Badge>
                            </div>
                          </div>

                          {/* Visual Step Progress */}
                          <div className="grid grid-cols-4 gap-2 text-[11px]">
                            {["Confirmed", "Packed", "In Transit", "Delivered"].map((step, idx) => (
                              <div key={step} className="space-y-1.5">
                                <div
                                  className={`h-1.5 rounded-full ${
                                    idx <= 1 ? "bg-emerald-500" : "bg-slate-200"
                                  }`}
                                />
                                <span
                                  className={`flex items-center gap-1 font-medium ${
                                    idx <= 1 ? "text-emerald-700" : "text-slate-400"
                                  }`}
                                >
                                  {idx <= 1 && <CheckCircle2 className="h-3 w-3" />}
                                  {step}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-3 pt-1">
                            {sub.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 pr-4"
                              >
                                <div className="relative h-11 w-11 overflow-hidden rounded-lg border bg-white">
                                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-slate-900 line-clamp-1">{item.name}</p>
                                  <p className="text-[11px] text-slate-500">
                                    Qty {item.quantity} • {formatCurrency(item.price * item.quantity)}
                                  </p>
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
              <EmptyState
                icon={Package}
                title="No orders placed yet"
                description="Once you place an order, you can track each vendor's shipment progress and delivery ETA right here."
                actionLabel="Browse Products"
                actionHref="/products"
              />
            )}
          </TabsContent>

          {/* TAB 3: Wishlist & Active Cart */}
          <TabsContent value="saved" className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Saved Wishlist ({wishlistProducts.length})</h2>
                <Link href="/wishlist" className="text-xs font-semibold text-emerald-600 hover:underline">
                  Manage Wishlist →
                </Link>
              </div>
              {wishlistProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {wishlistProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Heart}
                  title="No saved items yet"
                  description="Click the heart icon on any product to bookmark it for later."
                  actionLabel="Discover Deals"
                  actionHref="/flash-sale"
                />
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900">
                    You have {cartItems.reduce((c, i) => c + i.quantity, 0)} item(s) in your shopping cart
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Subtotal: <strong>{formatCurrency(cartTotal)}</strong> — Complete checkout anytime with Buyer
                    Protection.
                  </p>
                </div>
                <Button asChild className="bg-emerald-600 text-white hover:bg-emerald-700 shrink-0">
                  <Link href="/checkout">
                    Proceed to Checkout <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            )}
          </TabsContent>

          {/* TAB 4: Vendor & Support Chat Threads */}
          <TabsContent value="chats" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {threads.map((thread) => {
                const last = thread.messages[thread.messages.length - 1]
                return (
                  <div
                    key={thread.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                              thread.type === "vendor"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-indigo-100 text-indigo-700"
                            }`}
                          >
                            {thread.type === "vendor" ? (
                              <Store className="h-5 w-5" />
                            ) : (
                              <Headphones className="h-5 w-5" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">{thread.title}</h3>
                            <p className="text-xs text-slate-500">
                              {thread.messages.length} message{thread.messages.length === 1 ? "" : "s"}
                            </p>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className="border-emerald-200 bg-emerald-50 text-[10px] text-emerald-700"
                        >
                          Online
                        </Badge>
                      </div>
                      {last && (
                        <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 line-clamp-2">
                          <strong className="text-slate-800">{last.senderName}:</strong> {last.text}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-[11px] text-slate-400">
                        Updated {formatDateTime(thread.updatedAt)}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => openThread(thread.id)}
                        className="bg-indigo-600 text-white hover:bg-indigo-700 text-xs"
                      >
                        Resume Chat
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </TabsContent>

          {/* TAB 5: Password Reset & Security */}
          <TabsContent value="security">
            <div className="max-w-xl">
              <PasswordResetSection />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  )
}
