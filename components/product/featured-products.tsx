import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { ProductCard } from "@/components/product/product-card"
import { getFeaturedProducts } from "@/lib/products"

export function FeaturedProducts() {
  const products = getFeaturedProducts(5)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <Link href="/products" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          Ver todos os produtos
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
