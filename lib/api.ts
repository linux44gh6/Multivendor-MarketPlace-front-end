/**
 * Multi-Vendor Storefront API Client
 *
 * Connected to the NestJS + Prisma + 3-Node PostgreSQL + Redis backend via
 * `NEXT_PUBLIC_API_URL` (e.g. http://localhost:5000/api/v1).
 * Automatically unwraps the `{ success, statusCode, message, data }` envelope
 * and falls back gracefully to local catalog data when `NEXT_PUBLIC_API_URL` is unset.
 */

import type {
  Order,
  Product,
  ShippingAddress,
  SupportMessage,
  Vendor,
  CartItem,
} from "@/lib/types"
import {
  getProducts,
  getProductBySlug,
  getProductsByVendor,
} from "@/lib/data/products"
import { getVendors, getVendorBySlug } from "@/lib/data/vendors"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || ""

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  })

  const json = await res.json().catch(() => null)

  if (!res.ok) {
    const errMessage =
      (json && typeof json === "object" && "message" in json
        ? Array.isArray(json.message)
          ? json.message.join(", ")
          : String(json.message)
        : null) || `API error ${res.status}: ${res.statusText}`
    throw new Error(errMessage)
  }

  // Automatically unwrap NestJS TransformInterceptor envelope `{ success, data }`
  if (json && typeof json === "object" && "data" in json) {
    return (json as { data: T }).data
  }
  return json as T
}

export const marketplaceApi = {
  isRemoteConfigured: Boolean(API_BASE_URL),

  async fetchProducts(params?: {
    category?: string
    vendorId?: string
    q?: string
  }): Promise<Product[]> {
    if (API_BASE_URL) {
      const qs = new URLSearchParams()
      if (params?.category) qs.set("category", params.category)
      if (params?.vendorId) qs.set("vendorId", params.vendorId)
      if (params?.q) qs.set("q", params.q)
      const query = qs.toString()
      return apiFetch<Product[]>(`/products${query ? `?${query}` : ""}`)
    }
    let list = getProducts()
    if (params?.vendorId) list = getProductsByVendor(params.vendorId)
    return list
  },

  async fetchProductBySlug(slug: string): Promise<Product | undefined> {
    if (API_BASE_URL) {
      return apiFetch<Product>(`/products/${encodeURIComponent(slug)}`)
    }
    return getProductBySlug(slug)
  },

  async fetchVendors(): Promise<Vendor[]> {
    if (API_BASE_URL) {
      return apiFetch<Vendor[]>("/vendors")
    }
    return getVendors()
  },

  async fetchVendorBySlug(slug: string): Promise<Vendor | undefined> {
    if (API_BASE_URL) {
      return apiFetch<Vendor>(`/vendors/${encodeURIComponent(slug)}`)
    }
    return getVendorBySlug(slug)
  },

  async fetchCategories() {
    if (!API_BASE_URL) return []
    return apiFetch<
      Array<{
        id: string
        name: string
        slug: string
        image: string
        description: string
        featured: boolean
      }>
    >("/categories")
  },

  async validateCoupon(payload: {
    code: string
    subtotal: number
    vendorId?: string
    productIds?: string[]
  }): Promise<{
    valid: boolean
    discountAmount: number
    promotion: {
      id: string
      title: string
      code: string
      type: string
      discountType: string
      discountValue: number
    }
  }> {
    return apiFetch("/coupons/validate", {
      method: "POST",
      body: JSON.stringify(payload),
    })
  },

  async createMultiVendorOrder(payload: {
    items: CartItem[]
    address: ShippingAddress
    paymentMethod: string
    shippingMethod: "standard" | "express"
    discount: number
    promoCode?: string
  }): Promise<Order> {
    if (API_BASE_URL) {
      return apiFetch<Order>("/orders", {
        method: "POST",
        body: JSON.stringify({
          items: payload.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            selectedVariant: item.selectedVariant,
          })),
          address: payload.address,
          paymentMethod: payload.paymentMethod,
          shippingMethod: payload.shippingMethod,
          discount: payload.discount,
          promoCode: payload.promoCode,
          channel: "marketplace",
        }),
      })
    }

    // Local fallback when NEXT_PUBLIC_API_URL is not configured
    const orderId = `EM-${Date.now().toString().slice(-6)}`
    const grouped = new Map<string, CartItem[]>()
    for (const item of payload.items) {
      const list = grouped.get(item.vendorId) || []
      list.push(item)
      grouped.set(item.vendorId, list)
    }

    const perVendorShipping = payload.shippingMethod === "express" ? 14.99 : 0
    const vendorOrders = Array.from(grouped.entries()).map(
      ([vendorId, items], idx) => {
        const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
        const shippingFee =
          subtotal >= 99 && payload.shippingMethod === "standard"
            ? 0
            : perVendorShipping || 6.99
        return {
          subOrderId: `${orderId}-V${idx + 1}`,
          vendorId,
          vendorName: items[0].vendorName,
          vendorSlug: items[0].vendorSlug,
          status: "confirmed" as const,
          trackingCode: `TRK${Math.floor(10000000 + Math.random() * 90000000)}`,
          estimatedDelivery:
            payload.shippingMethod === "express"
              ? "1–2 business days"
              : "3–5 business days",
          items,
          subtotal,
          shippingFee,
        }
      },
    )

    const subtotal = vendorOrders.reduce((s, v) => s + v.subtotal, 0)
    const shippingTotal = vendorOrders.reduce((s, v) => s + v.shippingFee, 0)
    const total = Math.max(0, subtotal + shippingTotal - payload.discount)

    return {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: "confirmed",
      paymentMethod: payload.paymentMethod,
      shippingMethod: payload.shippingMethod,
      address: payload.address,
      subtotal,
      shippingTotal,
      discount: payload.discount,
      total,
      vendorOrders,
    }
  },

  async initSslcommerzPayment(payload: {
    items: CartItem[]
    address: ShippingAddress
    shippingMethod: "standard" | "express"
    discount: number
    promoCode?: string
    customerId?: string
  }): Promise<{
    order: Order
    tranId: string
    sessionkey?: string
    gatewayUrl: string
  }> {
    return apiFetch("/payments/sslcommerz/init", {
      method: "POST",
      body: JSON.stringify({
        items: payload.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          selectedVariant: item.selectedVariant,
        })),
        address: payload.address,
        paymentMethod: "sslcommerz",
        shippingMethod: payload.shippingMethod,
        discount: payload.discount,
        promoCode: payload.promoCode,
        customerId: payload.customerId,
        channel: "marketplace",
      }),
    })
  },

  async sendSupportMessage(payload: {
    threadId?: string
    message: string
    type: "platform" | "vendor"
    vendorId?: string
    vendorName?: string
    customerId?: string
    customerName?: string
    orderId?: string
  }): Promise<SupportMessage> {
    if (API_BASE_URL) {
      const data = await apiFetch<{ threadId: string; message: SupportMessage }>(
        "/support/chat",
        {
          method: "POST",
          body: JSON.stringify(payload),
        },
      )
      return data.message
    }
    const res = await fetch("/api/support/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      throw new Error("Failed to send support message")
    }
    return res.json() as Promise<SupportMessage>
  },

  async submitReview(payload: {
    productId: string
    author: string
    rating: number
    comment: string
    location?: string
    verifiedPurchase?: boolean
  }) {
    return apiFetch<{
      id: string
      productId: string
      author: string
      rating: number
      comment: string
      verifiedPurchase: boolean
      createdAt: string
    }>("/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    })
  },

  async trackAnalytics(payload: {
    eventType: "page_view" | "product_view" | "add_to_cart" | "checkout"
    vendorId?: string
    productId?: string
    source?: string
    sessionId: string
  }): Promise<void> {
    if (!API_BASE_URL) return
    try {
      await apiFetch("/analytics/track", {
        method: "POST",
        body: JSON.stringify({ ...payload, channel: "marketplace" }),
      })
    } catch {
      // Analytics tracking should never block UX
    }
  },
}
