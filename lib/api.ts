/**
 * Multi-Vendor Storefront API Client
 *
 * Configure `NEXT_PUBLIC_API_URL` in `.env.local` (e.g. https://api.yourdomain.com/v1)
 * to connect this storefront directly to your external multi-vendor backend server.
 * When `NEXT_PUBLIC_API_URL` is not set, methods gracefully fall back to the local
 * catalog/mock handlers so the storefront remains 100% functional during development.
 */

import type { Order, Product, ShippingAddress, SupportMessage, Vendor, CartItem } from "@/lib/types"
import { getProducts, getProductBySlug, getProductsByVendor } from "@/lib/data/products"
import { getVendors, getVendorBySlug } from "@/lib/data/vendors"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || ""

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  })
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`)
  }
  return res.json() as Promise<T>
}

export const marketplaceApi = {
  isRemoteConfigured: Boolean(API_BASE_URL),

  async fetchProducts(params?: { category?: string; vendorId?: string; q?: string }): Promise<Product[]> {
    if (API_BASE_URL) {
      const qs = new URLSearchParams()
      if (params?.category) qs.set("category", params.category)
      if (params?.vendorId) qs.set("vendorId", params.vendorId)
      if (params?.q) qs.set("q", params.q)
      return apiFetch<Product[]>(`/products?${qs.toString()}`)
    }
    let list = getProducts()
    if (params?.vendorId) list = getProductsByVendor(params.vendorId)
    return list
  },

  async fetchProductBySlug(slug: string): Promise<Product | undefined> {
    if (API_BASE_URL) {
      return apiFetch<Product>(`/products/${slug}`)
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
      return apiFetch<Vendor>(`/vendors/${slug}`)
    }
    return getVendorBySlug(slug)
  },

  async createMultiVendorOrder(payload: {
    items: CartItem[]
    address: ShippingAddress
    paymentMethod: string
    shippingMethod: "standard" | "express"
    discount: number
  }): Promise<Order> {
    if (API_BASE_URL) {
      return apiFetch<Order>("/orders", {
        method: "POST",
        body: JSON.stringify(payload),
      })
    }

    // Local multi-vendor order splitting simulation (mirrors real multi-vendor backend behavior)
    const orderId = `EM-${Date.now().toString().slice(-6)}`
    const grouped = new Map<string, CartItem[]>()
    for (const item of payload.items) {
      const list = grouped.get(item.vendorId) || []
      list.push(item)
      grouped.set(item.vendorId, list)
    }

    const perVendorShipping = payload.shippingMethod === "express" ? 14.99 : 0
    const vendorOrders = Array.from(grouped.entries()).map(([vendorId, items], idx) => {
      const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
      const shippingFee = subtotal >= 99 && payload.shippingMethod === "standard" ? 0 : perVendorShipping || 6.99
      return {
        subOrderId: `${orderId}-V${idx + 1}`,
        vendorId,
        vendorName: items[0].vendorName,
        vendorSlug: items[0].vendorSlug,
        status: "confirmed" as const,
        trackingCode: `TRK${Math.floor(10000000 + Math.random() * 90000000)}`,
        estimatedDelivery: payload.shippingMethod === "express" ? "1–2 business days" : "3–5 business days",
        items,
        subtotal,
        shippingFee,
      }
    })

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

  async sendSupportMessage(payload: {
    threadId: string
    message: string
    type: "platform" | "vendor"
    vendorId?: string
    vendorName?: string
    orderId?: string
  }): Promise<SupportMessage> {
    const endpoint = API_BASE_URL ? `${API_BASE_URL}/support/chat` : "/api/support/chat"
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      throw new Error("Failed to send support message")
    }
    return res.json() as Promise<SupportMessage>
  },
}
