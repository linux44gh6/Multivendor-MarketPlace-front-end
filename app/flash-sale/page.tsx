"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { getProducts } from "@/lib/products"

const allProducts = getProducts()

export default function FlashSalePage() {
  const flashProducts = allProducts.map((p) => ({
    ...p,
    flashPrice: (p.price * 0.7).toFixed(2), // 30% OFF
  }))

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-teal-600">🔥 Flash Sale Today Only!</h1>
          <p className="text-gray-600 mt-3 text-lg">Grab your favorite tech products with massive discounts.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`}>
              <Card className="group overflow-hidden border border-teal-200 hover:shadow-xl transition shadow-sm rounded-2xl">
                <div className="relative bg-white aspect-square overflow-hidden">
                  <img
                    src={product.images[0] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />

                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    30% OFF
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 group-hover:text-teal-600 line-clamp-2 mb-2">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                    <span className="text-xs text-gray-500">({product.rating})</span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div>
                      <p className="text-lg font-bold text-red-500">${product.flashPrice}</p>
                      <p className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</p>
                    </div>

                    <Button size="sm" className="bg-teal-500 hover:bg-teal-600 text-white rounded-lg">
                      Buy Now
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
