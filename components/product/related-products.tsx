import { ProductCard } from "@/components/product/product-card"
import { getRelatedProducts } from "@/lib/data/products"

interface RelatedProductsProps {
  categoryId: string
  currentProductId: string
}

export function RelatedProducts({ categoryId, currentProductId }: RelatedProductsProps) {
  const related = getRelatedProducts(categoryId, currentProductId, 4)

  if (related.length === 0) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {related.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
