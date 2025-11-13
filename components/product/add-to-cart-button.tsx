"use client"

import { useState } from "react"
import { ShoppingCart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { useCart } from "@/components/cart/use-cart"

interface Product {
  id: string
  name: string
  price: number
  slug: string
  image?: string
}

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
}

export function AddToCartButton({ product, quantity = 1, className }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)

    // Simulate a small delay for better UX
    setTimeout(() => {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        slug: product.slug,
        image: product.image,
      })

      setIsAdding(false)

      toast({
        title: "Product added",
        description: `${product.name} was added to your cart.`,
      })
    }, 500)
  }

  return (
    <Button onClick={handleAddToCart} disabled={isAdding} className={className} size="lg">
      {isAdding ? (
        "Adding..."
      ) : (
        <>
          <ShoppingCart className="mr-2 h-5 w-5" />
          Add to Cart
        </>
      )}
    </Button>
  )
}
