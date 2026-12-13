/**
 * Multi-Vendor Storefront LIVE API Client
 * Always fetches live data from NestJS + Prisma + PostgreSQL backend (NEXT_PUBLIC_API_URL).
 * Zero dummy/mock fallbacks.
 */

import type {
  CartItem,
  MarketplaceCategory,
  Order,
  Product,
  ShippingAddress,
  SupportMessage,
  Vendor,
} from '@/lib/types'
import { normalizeProduct, normalizeVendor } from '@/lib/server-data'

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1').replace(/\/$/, '')

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: 'no-store',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  })

  const json = await res.json().catch(() => null)

  if (!res.ok) {
    const errMessage =
      (json && typeof json === 'object' && 'message' in json
        ? Array.isArray(json.message)
          ? json.message.join(', ')
          : String(json.message)
        : null) || `API error ${res.status}: ${res.statusText}`
    throw new Error(errMessage)
  }

  if (json && typeof json === 'object' && 'data' in json) {
    const inner = (json as { data: unknown }).data
    if (inner && typeof inner === 'object' && 'items' in (inner as Record<string, unknown>)) {
      return (inner as { items: T }).items
    }
    return inner as T
  }
  return json as T
}

export const marketplaceApi = {
  isRemoteConfigured: true,

  async fetchProducts(params?: {
    category?: string
    vendorId?: string
    q?: string
    featured?: boolean
    onSale?: boolean
    limit?: number
  }): Promise<Product[]> {
    const qs = new URLSearchParams()
    if (params?.category) qs.set('category', params.category)
    if (params?.vendorId) qs.set('vendorId', params.vendorId)
    if (params?.q) qs.set('q', params.q)
    if (params?.featured) qs.set('featured', 'true')
    if (params?.onSale) qs.set('onSale', 'true')
    if (params?.limit) qs.set('limit', String(params.limit))
    const query = qs.toString()
    const raw = await apiFetch<unknown[]>(`/products${query ? `?${query}` : ''}`)
    return Array.isArray(raw)
      ? raw.map((item) => normalizeProduct(item as Record<string, unknown>))
      : []
  },

  async fetchProductBySlug(slug: string): Promise<Product | undefined> {
    const raw = await apiFetch<Record<string, unknown>>(`/products/${encodeURIComponent(slug)}`)
    return raw ? normalizeProduct(raw) : undefined
  },

  async fetchVendors(): Promise<Vendor[]> {
    const raw = await apiFetch<unknown[]>('/vendors')
    return Array.isArray(raw)
      ? raw.map((item) => normalizeVendor(item as Record<string, unknown>))
      : []
  },

  async fetchVendorBySlug(slug: string): Promise<Vendor | undefined> {
    const raw = await apiFetch<Record<string, unknown>>(`/vendors/${encodeURIComponent(slug)}`)
    return raw ? normalizeVendor(raw) : undefined
  },

  async fetchCategories(): Promise<MarketplaceCategory[]> {
    const raw = await apiFetch<MarketplaceCategory[]>('/categories')
    return Array.isArray(raw) ? raw : []
  },

  async validateCoupon(payload: {
    code: string
    subtotal: number
    vendorId?: string
    productIds?: string[]
    items?: Array<{ productId: string; vendorId: string; subtotal: number }>
  }): Promise<{
    valid: boolean
    discountAmount: number
    eligibleSubtotal?: number
    promotion: {
      id: string
      title: string
      code: string
      type: string
      scope?: string
      vendorId?: string | null
      vendorName?: string | null
      discountType: string
      discountValue: number
    }
  }> {
    return apiFetch('/coupons/validate', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  async createMultiVendorOrder(payload: {
    items: CartItem[]
    address: ShippingAddress
    paymentMethod: string
    shippingMethod: 'standard' | 'express'
    discount: number
    promoCode?: string
  }): Promise<Order> {
    return apiFetch<Order>('/orders', {
      method: 'POST',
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
        channel: 'marketplace',
      }),
    })
  },

  async initSslcommerzPayment(payload: {
    items: CartItem[]
    address: ShippingAddress
    shippingMethod: 'standard' | 'express'
    discount: number
    promoCode?: string
    customerId?: string
  }): Promise<{
    order: Order
    tranId: string
    sessionkey?: string
    gatewayUrl: string
  }> {
    return apiFetch('/payments/sslcommerz/init', {
      method: 'POST',
      body: JSON.stringify({
        items: payload.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          selectedVariant: item.selectedVariant,
        })),
        address: payload.address,
        paymentMethod: 'sslcommerz',
        shippingMethod: payload.shippingMethod,
        discount: payload.discount,
        promoCode: payload.promoCode,
        customerId: payload.customerId,
        channel: 'marketplace',
      }),
    })
  },

  async sendSupportMessage(payload: {
    threadId?: string
    message: string
    type: 'platform' | 'vendor'
    vendorId?: string
    vendorName?: string
    customerId?: string
    customerName?: string
    orderId?: string
  }): Promise<{ threadId: string; message: SupportMessage }> {
    return apiFetch<{ threadId: string; message: SupportMessage }>(
      '/support/chat',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    )
  },

  async fetchSupportThread(threadId: string): Promise<{
    id: string
    messages: SupportMessage[]
  } | null> {
    try {
      return await apiFetch<{ id: string; messages: SupportMessage[] }>(
        `/support/threads/${encodeURIComponent(threadId)}`,
      )
    } catch {
      return null
    }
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
    }>('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  async trackAnalytics(payload: {
    eventType: 'page_view' | 'product_view' | 'add_to_cart' | 'checkout'
    vendorId?: string
    productId?: string
    source?: string
    sessionId: string
  }): Promise<void> {
    try {
      await apiFetch('/analytics/track', {
        method: 'POST',
        body: JSON.stringify({ ...payload, channel: 'marketplace' }),
      })
    } catch {
      // Analytics tracking should never block UX
    }
  },
}
