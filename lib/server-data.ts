/**
 * Server-side data fetchers with Next.js ISR caching & Cache Tags.
 *
 * When NEXT_PUBLIC_API_URL (your Nest.js server) is configured, these functions
 * fetch directly on the server with `next: { revalidate, tags }` so pages stay
 * cached at the edge/server and refresh instantly via POST /api/revalidate.
 * When NEXT_PUBLIC_API_URL is unset, they fall back to local catalog data.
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

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || ""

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
        : { next: { revalidate: revalidateSeconds, tags } },
    )
    if (!res.ok) return null
    const json = (await res.json()) as unknown
    if (json && typeof json === "object" && "data" in json) {
      return (json as { data: T }).data
    }
    return json as T
  } catch {
    return null
  }
}

export async function getServerProducts(): Promise<Product[]> {
  const remote = await cachedServerFetch<Product[]>("/products", ["products"], 60)
  return remote ?? getProducts()
}

export async function getServerFeaturedProducts(limit = 8): Promise<Product[]> {
  const remote = await cachedServerFetch<Product[]>(`/products?featured=true&limit=${limit}`, ["products"], 60)
  return remote ?? getFeaturedProducts(limit)
}

export async function getServerFlashSaleProducts(): Promise<Product[]> {
  const remote = await cachedServerFetch<Product[]>("/products?onSale=true", ["products", "flash-sale"], 60)
  return remote ?? getFlashSaleProducts()
}

export async function getServerProductBySlug(slug: string): Promise<Product | undefined> {
  const remote = await cachedServerFetch<Product>(`/products/${slug}`, ["products", `product:${slug}`], 0)
  return remote ?? getProductBySlug(slug)
}

export async function getServerRelatedProducts(
  categorySlug: string,
  currentProductId: string,
  limit = 4
): Promise<Product[]> {
  const remote = await cachedServerFetch<Product[]>(
    `/products?category=${categorySlug}&limit=${limit + 1}`,
    ["products", `category:${categorySlug}`],
    60
  )
  if (remote) {
    return remote.filter((p) => p.id !== currentProductId).slice(0, limit)
  }
  return getRelatedProducts(categorySlug, currentProductId, limit)
}

export async function getServerVendors(): Promise<Vendor[]> {
  const remote = await cachedServerFetch<Vendor[]>("/vendors", ["vendors"], 120)
  return remote ?? getVendors()
}

export async function getServerVendorById(id: string): Promise<Vendor | undefined> {
  const remote = await cachedServerFetch<Vendor>(`/vendors/${id}`, ["vendors", `vendor:${id}`], 120)
  return remote ?? getVendorById(id)
}

export async function getServerVendorBySlug(slug: string): Promise<Vendor | undefined> {
  const remote = await cachedServerFetch<Vendor>(`/vendors/${slug}`, ["vendors", `vendor:${slug}`], 120)
  return remote ?? getVendorBySlug(slug)
}

export async function getServerProductsByVendor(vendorId: string, vendorSlug?: string): Promise<Product[]> {
  const tags = ["products", "vendors", ...(vendorSlug ? [`vendor:${vendorSlug}`] : [])]
  const remote = await cachedServerFetch<Product[]>(`/products?vendorId=${vendorId}`, tags, 60)
  return remote ?? getProductsByVendor(vendorId)
}
