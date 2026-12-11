import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { ProductDetailClient } from "@/components/product/product-detail-client"
import { ProductCard } from "@/components/product/product-card"
import {
  getServerProductBySlug,
  getServerProducts,
  getServerRelatedProducts,
  getServerVendorById,
} from "@/lib/server-data"

export const dynamic = "force-dynamic"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const products = await getServerProducts()
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getServerProductBySlug(params.slug)
  if (!product) {
    return { title: "Product Not Found — E-Mart" }
  }
  return {
    title: `${product.name} — E-Mart Marketplace`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getServerProductBySlug(params.slug)
  if (!product) {
    notFound()
  }

  const [vendor, related] = await Promise.all([
    getServerVendorById(product.vendorId),
    getServerRelatedProducts(product.categorySlug, product.id, 4),
  ])

  return (
    <div className="container py-8">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href="/" className="hover:text-emerald-600">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="hover:text-emerald-600">
          Products
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/products?category=${product.categorySlug}`} className="hover:text-emerald-600">
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-slate-900">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} vendor={vendor} />

      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
