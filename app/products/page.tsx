"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { Star, Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { getProducts } from "@/lib/products"
import { useSearchParams } from "next/navigation"

const allProducts = getProducts()

const CATEGORIES = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))]
const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Under $500", min: 0, max: 500 },
  { label: "$500 - $1000", min: 500, max: 1000 },
  { label: "$1000 - $2000", min: 1000, max: 2000 },
  { label: "Over $2000", min: 2000, max: Number.POSITIVE_INFINITY },
]
const ITEMS_PER_PAGE = 6

export default function AllProducts() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedPriceRange, setSelectedPriceRange] = useState(0)
  const [selectedRating, setSelectedRating] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(true)

  const searchParams = useSearchParams()

  // --- FIX: Apply ?filter= only once without infinite re-render ---
  useEffect(() => {
    const urlFilter = searchParams.get("filter")

    if (
      urlFilter &&
      CATEGORIES.includes(urlFilter) &&
      urlFilter !== selectedCategory
    ) {
      setSelectedCategory(urlFilter)
      setCurrentPage(1)
    }
  }, [searchParams]) // DO NOT add selectedCategory here (prevents infinite loop)

  // --- FILTERING ---
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const categoryMatch = selectedCategory === "All" || product.category === selectedCategory
      const priceRange = PRICE_RANGES[selectedPriceRange]
      const priceMatch = product.price >= priceRange.min && product.price <= priceRange.max
      const ratingMatch = product.rating >= selectedRating
      const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase())

      return categoryMatch && priceMatch && ratingMatch && searchMatch
    })
  }, [selectedCategory, selectedPriceRange, selectedRating, searchQuery])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // --- HANDLERS ---
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handlePriceChange = (index: number) => {
    setSelectedPriceRange(index)
    setCurrentPage(1)
  }

  const handleRatingChange = (rating: number) => {
    setSelectedRating(rating)
    setCurrentPage(1)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          
          {/* SIDEBAR FILTERS */}
          <aside className={`${showFilters ? "block" : "hidden"} w-full md:w-64 lg:w-80`}>
            <div className="sticky top-4 space-y-6 bg-white p-6 rounded-lg border border-teal-200">
              
              {/* Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-teal-500">Filters</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="md:hidden text-teal-500 hover:text-teal-700"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Search */}
              <div>
                <label className="block text-sm font-semibold text-teal-500 mb-2">
                  Search Products
                </label>
                <Input
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="border-teal-300 focus:border-teal-500"
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-semibold text-teal-500 mb-3">Category</h3>
                <div className="space-y-2">
                  {CATEGORIES.map((category) => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => handleCategoryChange(category)}
                        className="w-4 h-4 text-teal-500 cursor-pointer"
                      />
                      <span className="text-sm text-teal-500">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <h3 className="font-semibold text-teal-500 mb-3">Price Range</h3>
                <div className="space-y-2">
                  {PRICE_RANGES.map((range, index) => (
                    <label key={index} className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
                      <input
                        type="radio"
                        name="price"
                        checked={selectedPriceRange === index}
                        onChange={() => handlePriceChange(index)}
                        className="w-4 h-4 text-teal-500"
                      />
                      <span className="text-sm text-teal-500">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="font-semibold text-teal-500 mb-3">Minimum Rating</h3>
                <div className="space-y-2">
                  {[0, 3, 3.5, 4, 4.5].map((rating) => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
                      <input
                        type="radio"
                        name="rating"
                        checked={selectedRating === rating}
                        onChange={() => handleRatingChange(rating)}
                        className="w-4 h-4 text-teal-500"
                      />
                      <span className="text-sm text-teal-500">
                        {rating === 0 ? "All Ratings" : `${rating}+ Stars`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear */}
              <Button
                variant="outline"
                className="w-full text-teal-600 border-teal-300 hover:bg-teal-50"
                onClick={() => {
                  setSelectedCategory("All")
                  setSelectedPriceRange(0)
                  setSelectedRating(0)
                  setSearchQuery("")
                  setCurrentPage(1)
                }}
              >
                Clear Filters
              </Button>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-teal-500">
                Showing <span className="font-semibold">{paginatedProducts.length}</span> of{" "}
                <span className="font-semibold">{filteredProducts.length}</span> products
              </div>

              <Button
                variant="outline"
                className="md:hidden text-teal-600 border-teal-300 hover:bg-teal-50 gap-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={18} />
                Filters
              </Button>
            </div>

            {/* Products Grid */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {paginatedProducts.map((product) => (
                  <Link key={product.id} href={`/products/${product.slug}`} className="group">
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow border-teal-200">
                      
                      <div className="relative bg-teal-50 aspect-square overflow-hidden">
                        <img
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />

                        {product.isNew && (
                          <div className="absolute top-3 right-3 bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            New
                          </div>
                        )}

                        {product.stock === 0 && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-semibold">Out of Stock</span>
                          </div>
                        )}
                      </div>

                      <div className="p-4">
                        <h3 className="font-semibold text-teal-500 mb-2 line-clamp-2 group-hover:text-teal-600">
                          {product.name}
                        </h3>

                        <div className="flex items-center gap-1 mb-3">
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                className={
                                  i < Math.floor(product.rating)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-teal-300"
                                }
                              />
                            ))}
                          </div>
                          <span className="text-xs text-teal-500">({product.rating})</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-teal-500">
                            ${product.price.toFixed(2)}
                          </span>
                          <Button size="sm" className="bg-teal-500 hover:bg-teal-600 text-white">
                            View
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-teal-500 text-lg">No products found matching your filters.</p>
                <Button
                  variant="outline"
                  className="mt-4 text-teal-600 border-teal-300 hover:bg-teal-50"
                  onClick={() => {
                    setSelectedCategory("All")
                    setSelectedPriceRange(0)
                    setSelectedRating(0)
                    setSearchQuery("")
                    setCurrentPage(1)
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="text-teal-600 border-teal-300 hover:bg-teal-50 disabled:opacity-50"
                >
                  Previous
                </Button>

                {Array.from({ length: totalPages }).map((_, i) => (
                  <Button
                    key={i + 1}
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    onClick={() => setCurrentPage(i + 1)}
                    className={
                      currentPage === i + 1
                        ? "bg-teal-500 hover:bg-teal-600 text-white"
                        : "text-teal-600 border-teal-300 hover:bg-teal-50"
                    }
                  >
                    {i + 1}
                  </Button>
                ))}

                <Button
                  variant="outline"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="text-teal-600 border-teal-300 hover:bg-teal-50 disabled:opacity-50"
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
