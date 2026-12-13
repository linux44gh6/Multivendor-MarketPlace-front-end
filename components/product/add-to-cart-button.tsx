"use client"

import { useState } from "react"
import { ShoppingCart, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { useCart } from "@/components/cart/use-cart"
import type { Product } from "@/lib/types"

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  selectedVariant?: string
  className?: string
}

export function AddToCartButton({ product, quantity = 1, selectedVariant, className }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [justAdded, setJustAdded] = useState(false)

  const vendor = product.vendorName ? { id: product.vendorId, name: product.vendorName, slug: product.vendorSlug || product.vendorId } : null
  const effectivePrice = product.isOnSale && product.salePrice ? product.salePrice : product.price

  const handleAddToCart = () => {
    if (product.stock <= 0) return
    const cartKey = selectedVariant ? `${product.id}::${selectedVariant}` : product.id

    addItem({
      id: cartKey,
      productId: product.id,
      name: product.name,
      price: effectivePrice,
      quantity: Math.max(1, quantity),
      slug: product.slug,
      image: product.images[0],
      vendorId: product.vendorId,
      vendorName: vendor?.name || "Verified Seller",
      vendorSlug: vendor?.slug || "",
      selectedVariant,
    })

    setJustAdded(true)
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your shopping cart.`,
    })
    setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <Button
      onClick={handleAddToCart}
      disabled={product.stock <= 0}
      className={className}
      size="lg"
    >
      {justAdded ? (
        <>
          <Check className="mr-2 h-5 w-5" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-5 w-5" />
          {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
        </>
      )}
    </Button>
  )
}
