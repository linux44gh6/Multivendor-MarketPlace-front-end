import { ProductCard } from "@/components/product/product-card"
import { getFeaturedProducts } from "@/lib/data/products"

export function FeaturedProducts() {
  const products = getFeaturedProducts(8)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
