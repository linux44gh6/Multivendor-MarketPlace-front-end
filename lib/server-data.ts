/**
 * Server-side data fetchers with Next.js ISR caching & Cache Tags.
 *
 * Resilient against different Nest.js endpoint conventions (/products/:slug,
 * /products/slug/:slug, or list lookup) and safely normalizes backend payloads
 * so product & vendor detail pages never 404 or crash on partial fields.
 */

import type { Product, Vendor } from "@/lib/types"
import {
  getProducts,
  getProductBySlug,
  getProductsByVendor,
  getFeaturedProducts,
  getFlashSaleProducts,
  getRelatedProducts,
} from "@/lib/data/products"
import { getVendors, getVendorById, getVendorBySlug } from "@/lib/data/vendors"
import { slugify } from "@/lib/utils"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || ""

function unwrapPayload<T>(json: unknown): T | null {
  if (!json || typeof json !== "object") return (json as T) ?? null
  const obj = json as Record<string, unknown>
  if ("data" in obj && obj.data !== undefined) {
    const inner = obj.data
    if (inner && typeof inner === "object" && "items" in (inner as Record<string, unknown>)) {
      return (inner as { items: T }).items
    }
    return inner as T
  }
  if ("items" in obj && Array.isArray(obj.items)) {
    return obj.items as T
  }
  return json as T
}

function normalizeProduct(raw: Partial<Product> & Record<string, unknown>): Product {
  const name = String(raw.name || raw.title || "Untitled Product")
  const id = String(raw.id || raw._id || slugify(name))
  const slug = String(raw.slug || slugify(name) || id)
  const category = String(
    typeof raw.category === "string"
      ? raw.category
      : (raw.category as { name?: string } | undefined)?.name || "General"
  )
  const categorySlug = String(raw.categorySlug || slugify(category))
  const price = Number(raw.price ?? 0)
  const comparePrice = raw.comparePrice !== undefined && raw.comparePrice !== null ? Number(raw.comparePrice) : undefined
  const salePrice = raw.salePrice !== undefined && raw.salePrice !== null ? Number(raw.salePrice) : undefined
  const rawImages = Array.isArray(raw.images)
    ? raw.images.filter((img): img is string => typeof img === "string" && img.length > 0)
    : typeof raw.image === "string" && raw.image.length > 0
      ? [raw.image]
      : []

  const rawDims = (raw.dimensions && typeof raw.dimensions === "object" ? raw.dimensions : {}) as Record<
    string,
    unknown
  >

  return {
    id,
    name,
    slug,
    description: String(raw.description || "Verified marketplace product backed by E-Mart Buyer Protection."),
    price: Number.isFinite(price) ? price : 0,
    comparePrice: comparePrice !== undefined && Number.isFinite(comparePrice) ? comparePrice : undefined,
    salePrice: salePrice !== undefined && Number.isFinite(salePrice) ? salePrice : undefined,
    isOnSale: Boolean(raw.isOnSale ?? (salePrice !== undefined && salePrice < price)),
    isNew: Boolean(raw.isNew),
    isFeatured: Boolean(raw.isFeatured),
    images: rawImages.length > 0 ? rawImages : ["/placeholder.svg"],
    category,
    categorySlug,
    rating: Number.isFinite(Number(raw.rating)) && Number(raw.rating) > 0 ? Number(raw.rating) : 4.8,
    reviewCount: Number.isFinite(Number(raw.reviewCount)) ? Number(raw.reviewCount) : 12,
    stock: Number.isFinite(Number(raw.stock)) ? Number(raw.stock) : 20,
    sku: String(raw.sku || `SKU-${id.slice(0, 8).toUpperCase()}`),
    brand: String(raw.brand || "E-Mart Verified"),
    vendorId: String(
      raw.vendorId || (raw.vendor as { id?: string } | undefined)?.id || "v-technova"
    ),
    weight: Number.isFinite(Number(raw.weight)) ? Number(raw.weight) : 0.5,
    dimensions: {
      width: Number.isFinite(Number(rawDims.width)) ? Number(rawDims.width) : 15,
      height: Number.isFinite(Number(rawDims.height)) ? Number(rawDims.height) : 10,
      length: Number.isFinite(Number(rawDims.length)) ? Number(rawDims.length) : 20,
    },
    features: Array.isArray(raw.features)
      ? raw.features.map(String)
      : ["Verified multi-vendor authenticity", "30-day E-Mart Buyer Protection", "Tracked express delivery"],
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [categorySlug],
    variants: Array.isArray(raw.variants) ? raw.variants : undefined,
    reviews: Array.isArray(raw.reviews) ? raw.reviews : undefined,
  }
}

function normalizeVendor(raw: Partial<Vendor> & Record<string, unknown>): Vendor {
  const name = String(raw.name || raw.storeName || "Verified Store")
  const id = String(raw.id || raw._id || slugify(name))
  const slug = String(raw.slug || slugify(name) || id)
  return {
    id,
    name,
    slug,
    tagline: String(raw.tagline || "Verified E-Mart Multi-Vendor Store"),
    description: String(raw.description || `${name} is a verified seller on E-Mart Global Marketplace.`),
    logo: String(raw.logo || "/placeholder-logo.png"),
    banner: String(raw.banner || "/ecommerce-modern-hero.jpg"),
    rating: Number.isFinite(Number(raw.rating)) && Number(raw.rating) > 0 ? Number(raw.rating) : 4.8,
    reviewCount: Number.isFinite(Number(raw.reviewCount)) ? Number(raw.reviewCount) : 120,
    verified: raw.verified !== undefined ? Boolean(raw.verified) : true,
    location: String(raw.location || "Global Fulfillment Center"),
    joinedDate: String(raw.joinedDate || "2024-01-01"),
    responseTime: String(raw.responseTime || "Under 30 mins"),
    shipOnTimeRate: Number.isFinite(Number(raw.shipOnTimeRate)) ? Number(raw.shipOnTimeRate) : 98,
    returnPolicy: String(raw.returnPolicy || "30-day hassle-free returns"),
    categories: Array.isArray(raw.categories) ? raw.categories.map(String) : ["General"],
    supportEmail: String(raw.supportEmail || "support@emart-marketplace.com"),
  }
}

async function cachedServerFetch<T>(
  path: string,
  tags: string[],
  revalidateSeconds = 60
): Promise<T | null> {
  if (!API_BASE_URL) return null
  try {
    const res = await fetch(
      `${API_BASE_URL}${path}`,
      revalidateSeconds === 0
        ? { cache: "no-store" }
        : { next: { revalidate: revalidateSeconds, tags } }
    )
    if (!res.ok) return null
    const json = (await res.json()) as unknown
    return unwrapPayload<T>(json)
  } catch {
    return null
  }
}

export async function getServerProducts(): Promise<Product[]> {
  const remote = await cachedServerFetch<unknown[]>("/products", ["products"], 60)
  if (Array.isArray(remote) && remote.length > 0) {
    return remote.map((item) => normalizeProduct(item as Record<string, unknown>))
  }
  return getProducts()
}

export async function getServerFeaturedProducts(limit = 8): Promise<Product[]> {
  const remote = await cachedServerFetch<unknown[]>(`/products?featured=true&limit=${limit}`, ["products"], 60)
  if (Array.isArray(remote) && remote.length > 0) {
    return remote.map((item) => normalizeProduct(item as Record<string, unknown>)).slice(0, limit)
  }
  return getFeaturedProducts(limit)
}

export async function getServerFlashSaleProducts(): Promise<Product[]> {
  const remote = await cachedServerFetch<unknown[]>("/products?onSale=true", ["products", "flash-sale"], 60)
  if (Array.isArray(remote) && remote.length > 0) {
    return remote.map((item) => normalizeProduct(item as Record<string, unknown>))
  }
  return getFlashSaleProducts()
}

export async function getServerProductBySlug(slug: string): Promise<Product | undefined> {
  const normalizedSlug = decodeURIComponent(slug).trim()

  // 1. Try direct /products/:slug endpoint
  const direct = await cachedServerFetch<Record<string, unknown>>(
    `/products/${encodeURIComponent(normalizedSlug)}`,
    ["products", `product:${normalizedSlug}`],
    0
  )
  if (direct && !Array.isArray(direct) && (direct.id || direct._id || direct.name || direct.slug)) {
    return normalizeProduct(direct)
  }

  // 2. Try /products/slug/:slug convention (common in Nest.js when :id is UUID)
  const bySlugRoute = await cachedServerFetch<Record<string, unknown>>(
    `/products/slug/${encodeURIComponent(normalizedSlug)}`,
    ["products", `product:${normalizedSlug}`],
    0
  )
  if (bySlugRoute && !Array.isArray(bySlugRoute) && (bySlugRoute.id || bySlugRoute._id || bySlugRoute.name)) {
    return normalizeProduct(bySlugRoute)
  }

  // 3. Fallback: search the full server product list by slug or id
  const allServerProducts = await getServerProducts()
  const matchedRemote = allServerProducts.find(
    (p) =>
      p.slug.toLowerCase() === normalizedSlug.toLowerCase() ||
      p.id.toLowerCase() === normalizedSlug.toLowerCase()
  )
  if (matchedRemote) {
    return matchedRemote
  }

  // 4. Local mock fallback
  return getProductBySlug(normalizedSlug)
}

export async function getServerRelatedProducts(
  categorySlug: string,
  currentProductId: string,
  limit = 4
): Promise<Product[]> {
  const remote = await cachedServerFetch<unknown[]>(
    `/products?category=${encodeURIComponent(categorySlug)}&limit=${limit + 1}`,
    ["products", `category:${categorySlug}`],
    60
  )
  if (Array.isArray(remote) && remote.length > 0) {
    return remote
      .map((item) => normalizeProduct(item as Record<string, unknown>))
      .filter((p) => p.id !== currentProductId)
      .slice(0, limit)
  }
  return getRelatedProducts(categorySlug, currentProductId, limit)
}

export async function getServerVendors(): Promise<Vendor[]> {
  const remote = await cachedServerFetch<unknown[]>("/vendors", ["vendors"], 120)
  if (Array.isArray(remote) && remote.length > 0) {
    return remote.map((item) => normalizeVendor(item as Record<string, unknown>))
  }
  return getVendors()
}

export async function getServerVendorById(id: string): Promise<Vendor | undefined> {
  const direct = await cachedServerFetch<Record<string, unknown>>(
    `/vendors/${encodeURIComponent(id)}`,
    ["vendors", `vendor:${id}`],
    120
  )
  if (direct && !Array.isArray(direct) && (direct.id || direct._id || direct.name)) {
    return normalizeVendor(direct)
  }
  const all = await getServerVendors()
  return all.find((v) => v.id === id) ?? getVendorById(id)
}

export async function getServerVendorBySlug(slug: string): Promise<Vendor | undefined> {
  const normalizedSlug = decodeURIComponent(slug).trim()

  const direct = await cachedServerFetch<Record<string, unknown>>(
    `/vendors/${encodeURIComponent(normalizedSlug)}`,
    ["vendors", `vendor:${normalizedSlug}`],
    120
  )
  if (direct && !Array.isArray(direct) && (direct.id || direct._id || direct.name)) {
    return normalizeVendor(direct)
  }

  const bySlugRoute = await cachedServerFetch<Record<string, unknown>>(
    `/vendors/slug/${encodeURIComponent(normalizedSlug)}`,
    ["vendors", `vendor:${normalizedSlug}`],
    120
  )
  if (bySlugRoute && !Array.isArray(bySlugRoute) && (bySlugRoute.id || bySlugRoute._id || bySlugRoute.name)) {
    return normalizeVendor(bySlugRoute)
  }

  const all = await getServerVendors()
  return (
    all.find(
      (v) =>
        v.slug.toLowerCase() === normalizedSlug.toLowerCase() ||
        v.id.toLowerCase() === normalizedSlug.toLowerCase()
    ) ?? getVendorBySlug(normalizedSlug)
  )
}

export async function getServerProductsByVendor(vendorId: string, vendorSlug?: string): Promise<Product[]> {
  const tags = ["products", "vendors", ...(vendorSlug ? [`vendor:${vendorSlug}`] : [])]
  const remote = await cachedServerFetch<unknown[]>(
    `/products?vendorId=${encodeURIComponent(vendorId)}`,
    tags,
    60
  )
  if (Array.isArray(remote) && remote.length > 0) {
    return remote.map((item) => normalizeProduct(item as Record<string, unknown>))
  }
  return getProductsByVendor(vendorId)
}
