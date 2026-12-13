import { Suspense } from "react"
import type { Metadata } from "next"
import { getServerProducts, getServerVendors } from "@/lib/server-data"
import { ProductsCatalogClient } from "@/components/product/products-catalog-client"
import ProductsLoading from "@/app/products/loading"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Marketplace Catalog — E-Mart",
  description: "Browse verified multi-vendor products across electronics, fashion, home & living, beauty, and wellness.",
}

export default async function AllProductsPage() {
  const [products, vendors] = await Promise.all([getServerProducts(), getServerVendors()])

  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsCatalogClient initialProducts={products} initialVendors={vendors} />
    </Suspense>
  )
}
