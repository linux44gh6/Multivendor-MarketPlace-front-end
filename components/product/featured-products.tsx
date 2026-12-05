import { ProductCard } from "@/components/product/product-card"
import { getFeaturedProducts } from "@/lib/data/products"
import type { Product } from "@/lib/types"

interface FeaturedProductsProps {
  products?: Product[]
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const list = products ?? getFeaturedProducts(8)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {list.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
