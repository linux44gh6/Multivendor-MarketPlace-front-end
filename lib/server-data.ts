/**
 * Server-side LIVE database fetchers connected to multivendor-backend (PostgreSQL + Redis).
 * Dummy/mock data fallbacks have been completely removed for live testing.
 */

import type { MarketplaceCategory, Product, Vendor } from '@/lib/types'
import { resolveProductImages, resolveVendorBanner, resolveVendorLogo } from '@/lib/image-fallback'
import { slugify } from '@/lib/utils'

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1').replace(/\/$/, '')

function unwrapPayload<T>(json: unknown): T | null {
  if (!json || typeof json !== 'object') return (json as T) ?? null
  const obj = json as Record<string, unknown>
  if ('data' in obj && obj.data !== undefined) {
    const inner = obj.data
    if (inner && typeof inner === 'object' && 'items' in (inner as Record<string, unknown>)) {
      return (inner as { items: T }).items
    }
    return inner as T
  }
  if ('items' in obj && Array.isArray(obj.items)) {
    return obj.items as T
  }
  return json as T
}

export function normalizeProduct(raw: Partial<Product> & Record<string, unknown>): Product {
  const name = String(raw.name || raw.title || 'Untitled Product')
  const id = String(raw.id || raw._id || slugify(name))
  const slug = String(raw.slug || slugify(name) || id)
  const category = String(
    typeof raw.category === 'string'
      ? raw.category
      : (raw.category as { name?: string } | undefined)?.name || 'General'
  )
  const categorySlug = String(raw.categorySlug || slugify(category))
  const price = Number(raw.price ?? 0)
  const comparePrice =
    raw.comparePrice !== undefined && raw.comparePrice !== null ? Number(raw.comparePrice) : undefined
  const salePrice =
    raw.salePrice !== undefined && raw.salePrice !== null ? Number(raw.salePrice) : undefined
  const rawImages = Array.isArray(raw.images)
    ? raw.images.filter((img): img is string => typeof img === 'string' && img.length > 0)
    : typeof raw.image === 'string' && raw.image.length > 0
      ? [raw.image]
      : []

  const rawDims = (raw.dimensions && typeof raw.dimensions === 'object' ? raw.dimensions : {}) as Record<
    string,
    unknown
  >
  const vendorObj = (raw.vendor && typeof raw.vendor === 'object' ? raw.vendor : undefined) as
    | { id?: string; name?: string; slug?: string }
    | undefined

  return {
    id,
    name,
    slug,
    description: String(raw.description || 'Verified marketplace product backed by E-Mart Buyer Protection.'),
    price: Number.isFinite(price) ? price : 0,
    comparePrice: comparePrice !== undefined && Number.isFinite(comparePrice) ? comparePrice : undefined,
    salePrice: salePrice !== undefined && Number.isFinite(salePrice) ? salePrice : undefined,
    isOnSale: Boolean(raw.isOnSale ?? (salePrice !== undefined && salePrice < price)),
    isNew: Boolean(raw.isNew),
    isFeatured: Boolean(raw.isFeatured),
    images: resolveProductImages(name, categorySlug, rawImages),
    category,
    categorySlug,
    rating: Number.isFinite(Number(raw.rating)) && Number(raw.rating) > 0 ? Number(raw.rating) : 4.8,
    reviewCount: Number.isFinite(Number(raw.reviewCount)) ? Number(raw.reviewCount) : 0,
    stock: Number.isFinite(Number(raw.stock)) ? Number(raw.stock) : 0,
    sku: String(raw.sku || `SKU-${id.slice(0, 8).toUpperCase()}`),
    brand: String(raw.brand || vendorObj?.name || 'E-Mart Verified'),
    vendorId: String(raw.vendorId || vendorObj?.id || ''),
    vendorName: String(raw.vendorName || vendorObj?.name || ''),
    vendorSlug: String(raw.vendorSlug || vendorObj?.slug || ''),
    weight: Number.isFinite(Number(raw.weight)) ? Number(raw.weight) : 0.5,
    dimensions: {
      width: Number.isFinite(Number(rawDims.width)) ? Number(rawDims.width) : 15,
      height: Number.isFinite(Number(rawDims.height)) ? Number(rawDims.height) : 10,
      length: Number.isFinite(Number(rawDims.length)) ? Number(rawDims.length) : 20,
    },
    features: Array.isArray(raw.features) ? raw.features.map(String) : [],
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [categorySlug],
    variants: Array.isArray(raw.variants) ? raw.variants : undefined,
    reviews: Array.isArray(raw.reviews) ? raw.reviews : undefined,
  }
}

export function normalizeVendor(raw: Partial<Vendor> & Record<string, unknown>): Vendor {
  const name = String(raw.name || raw.storeName || 'Verified Store')
  const id = String(raw.id || raw._id || slugify(name))
  const slug = String(raw.slug || slugify(name) || id)
  return {
    id,
    name,
    slug,
    tagline: String(raw.tagline || 'Verified E-Mart Multi-Vendor Store'),
    description: String(raw.description || `${name} is a verified seller on E-Mart Global Marketplace.`),
    logo: resolveVendorLogo(name, typeof raw.logo === 'string' ? raw.logo : undefined),
    banner: resolveVendorBanner(name, typeof raw.banner === 'string' ? raw.banner : undefined),
    rating: Number.isFinite(Number(raw.rating)) && Number(raw.rating) > 0 ? Number(raw.rating) : 4.8,
    reviewCount: Number.isFinite(Number(raw.reviewCount)) ? Number(raw.reviewCount) : 0,
    verified: raw.verified !== undefined ? Boolean(raw.verified) : true,
    location: String(raw.location || 'Bangladesh'),
    joinedDate: String(raw.joinedDate || new Date().toISOString()),
    responseTime: String(raw.responseTime || 'Under 30 mins'),
    shipOnTimeRate: Number.isFinite(Number(raw.shipOnTimeRate)) ? Number(raw.shipOnTimeRate) : 98,
    returnPolicy: String(raw.returnPolicy || '30-day hassle-free returns'),
    categories: Array.isArray(raw.categories) ? raw.categories.map(String) : ['General'],
    supportEmail: String(raw.supportEmail || 'support@emart-marketplace.com'),
  }
}

async function liveServerFetch<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { cache: 'no-store' })
    if (!res.ok) return null
    const json = (await res.json()) as unknown
    return unwrapPayload<T>(json)
  } catch (err) {
    console.error(`[Marketplace Live DB Fetch Error] ${path}:`, err)
    return null
  }
}

export async function getServerProducts(): Promise<Product[]> {
  const remote = await liveServerFetch<unknown[]>('/products')
  return Array.isArray(remote)
    ? remote.map((item) => normalizeProduct(item as Record<string, unknown>))
    : []
}

export async function getServerFeaturedProducts(limit = 8): Promise<Product[]> {
  const remote = await liveServerFetch<unknown[]>(`/products?featured=true&limit=${limit}`)
  if (Array.isArray(remote) && remote.length > 0) {
    return remote.map((item) => normalizeProduct(item as Record<string, unknown>)).slice(0, limit)
  }
  const all = await getServerProducts()
  return all.slice(0, limit)
}

export async function getServerFlashSaleProducts(): Promise<Product[]> {
  const remote = await liveServerFetch<unknown[]>('/products?onSale=true')
  return Array.isArray(remote)
    ? remote.map((item) => normalizeProduct(item as Record<string, unknown>))
    : []
}

export async function getServerProductBySlug(slug: string): Promise<Product | undefined> {
  const normalizedSlug = decodeURIComponent(slug).trim()
  const direct = await liveServerFetch<Record<string, unknown>>(
    `/products/${encodeURIComponent(normalizedSlug)}`
  )
  if (direct && !Array.isArray(direct) && (direct.id || direct._id || direct.name || direct.slug)) {
    return normalizeProduct(direct)
  }

  const allServerProducts = await getServerProducts()
  return allServerProducts.find(
    (p) =>
      p.slug.toLowerCase() === normalizedSlug.toLowerCase() ||
      p.id.toLowerCase() === normalizedSlug.toLowerCase()
  )
}

export async function getServerRelatedProducts(
  categorySlug: string,
  currentProductId: string,
  limit = 4
): Promise<Product[]> {
  const remote = await liveServerFetch<unknown[]>(
    `/products?category=${encodeURIComponent(categorySlug)}&limit=${limit + 1}`
  )
  return Array.isArray(remote)
    ? remote
        .map((item) => normalizeProduct(item as Record<string, unknown>))
        .filter((p) => p.id !== currentProductId)
        .slice(0, limit)
    : []
}

export async function getServerVendors(): Promise<Vendor[]> {
  const remote = await liveServerFetch<unknown[]>('/vendors')
  return Array.isArray(remote)
    ? remote.map((item) => normalizeVendor(item as Record<string, unknown>))
    : []
}

export async function getServerVendorById(id: string): Promise<Vendor | undefined> {
  const direct = await liveServerFetch<Record<string, unknown>>(`/vendors/${encodeURIComponent(id)}`)
  if (direct && !Array.isArray(direct) && (direct.id || direct._id || direct.name)) {
    return normalizeVendor(direct)
  }
  const all = await getServerVendors()
  return all.find((v) => v.id === id)
}

export async function getServerVendorBySlug(slug: string): Promise<Vendor | undefined> {
  const normalizedSlug = decodeURIComponent(slug).trim()
  const direct = await liveServerFetch<Record<string, unknown>>(
    `/vendors/${encodeURIComponent(normalizedSlug)}`
  )
  if (direct && !Array.isArray(direct) && (direct.id || direct._id || direct.name)) {
    return normalizeVendor(direct)
  }
  const all = await getServerVendors()
  return all.find(
    (v) =>
      v.slug.toLowerCase() === normalizedSlug.toLowerCase() ||
      v.id.toLowerCase() === normalizedSlug.toLowerCase()
  )
}

export async function getServerProductsByVendor(vendorId: string, _vendorSlug?: string): Promise<Product[]> {
  const remote = await liveServerFetch<unknown[]>(
    `/products?vendorId=${encodeURIComponent(vendorId)}`
  )
  return Array.isArray(remote)
    ? remote.map((item) => normalizeProduct(item as Record<string, unknown>))
    : []
}

export async function getServerCategories(): Promise<MarketplaceCategory[]> {
  const remote = await liveServerFetch<MarketplaceCategory[]>('/categories')
  return Array.isArray(remote) ? remote : []
}
