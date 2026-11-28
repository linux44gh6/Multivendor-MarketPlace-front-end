"use client"

import { Suspense, useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Filter, Search, SlidersHorizontal, X, Store } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProductCard } from "@/components/product/product-card"
import { CATEGORIES, getProducts } from "@/lib/data/products"
import { getVendors } from "@/lib/data/vendors"

const allProducts = getProducts()
const allVendors = getVendors()

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Under $75", min: 0, max: 75 },
  { label: "$75 – $150", min: 75, max: 150 },
  { label: "$150 – $300", min: 150, max: 300 },
  { label: "Over $300", min: 300, max: Number.POSITIVE_INFINITY },
]

const ITEMS_PER_PAGE = 8

function ProductsCatalogContent() {
  const searchParams = useSearchParams()

  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedVendor, setSelectedVendor] = useState("all")
  const [selectedPriceRange, setSelectedPriceRange] = useState(0)
  const [selectedRating, setSelectedRating] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [currentPage, setCurrentPage] = useState(1)
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  useEffect(() => {
    const q = searchParams.get("q")
    const cat = searchParams.get("category") || searchParams.get("filter")
    const vendor = searchParams.get("vendor")

    if (q !== null) setSearchQuery(q)
    if (cat) setSelectedCategory(cat.toLowerCase())
    if (vendor) setSelectedVendor(vendor)
    setCurrentPage(1)
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    const priceRange = PRICE_RANGES[selectedPriceRange]
    const list = allProducts.filter((product) => {
      const effectivePrice = product.isOnSale && product.salePrice ? product.salePrice : product.price
      const categoryMatch =
        selectedCategory === "all" ||
        product.categorySlug.toLowerCase() === selectedCategory ||
        product.category.toLowerCase() === selectedCategory
      const vendorMatch = selectedVendor === "all" || product.vendorId === selectedVendor
      const priceMatch = effectivePrice >= priceRange.min && effectivePrice <= priceRange.max
      const ratingMatch = product.rating >= selectedRating
      const query = searchQuery.trim().toLowerCase()
      const searchMatch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.tags.some((t) => t.toLowerCase().includes(query))

      return categoryMatch && vendorMatch && priceMatch && ratingMatch && searchMatch
    })

    const sorted = [...list]
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price))
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price))
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
    }
    return sorted
  }, [selectedCategory, selectedVendor, selectedPriceRange, selectedRating, searchQuery, sortBy])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const clearFilters = () => {
    setSelectedCategory("all")
    setSelectedVendor("all")
    setSelectedPriceRange(0)
    setSelectedRating(0)
    setSearchQuery("")
    setSortBy("featured")
    setCurrentPage(1)
  }

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedVendor !== "all" ||
    selectedPriceRange !== 0 ||
    selectedRating !== 0 ||
    Boolean(searchQuery.trim())

  return (
    <div className="container py-8">
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Marketplace Catalog</h1>
          <p className="mt-1 text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-800">{filteredProducts.length}</span> verified products
            across {allVendors.length} trusted sellers
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="lg:hidden gap-2"
            onClick={() => setShowMobileFilters((v) => !v)}
          >
            <Filter className="h-4 w-4" />
            Filters
          </Button>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400 hidden sm:block" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] bg-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="newest">Newest Arrivals</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showMobileFilters ? "block" : "hidden"} lg:block w-full lg:w-64 shrink-0`}>
          <div className="sticky top-28 space-y-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Filters</h2>
              <div className="flex items-center gap-2">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowMobileFilters(false)}
                  className="lg:hidden text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Search */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Keyword
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="pl-9 text-sm"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Category</h3>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all")
                    setCurrentPage(1)
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition ${
                    selectedCategory === "all"
                      ? "bg-emerald-50 font-semibold text-emerald-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-xs text-slate-400">{allProducts.length}</span>
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug)
                      setCurrentPage(1)
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition ${
                      selectedCategory === cat.slug
                        ? "bg-emerald-50 font-semibold text-emerald-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Vendor Filter (Multi-Vendor) */}
            <div>
              <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Store className="h-3.5 w-3.5 text-emerald-600" />
                Verified Vendor
              </h3>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedVendor("all")
                    setCurrentPage(1)
                  }}
                  className={`flex w-full items-center rounded-lg px-2.5 py-1.5 text-sm transition ${
                    selectedVendor === "all"
                      ? "bg-emerald-50 font-semibold text-emerald-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  All Verified Stores
                </button>
                {allVendors.map((vendor) => (
                  <button
                    key={vendor.id}
                    type="button"
                    onClick={() => {
                      setSelectedVendor(vendor.id)
                      setCurrentPage(1)
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition ${
                      selectedVendor === vendor.id
                        ? "bg-emerald-50 font-semibold text-emerald-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="truncate">{vendor.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Price Range</h3>
              <div className="space-y-1.5">
                {PRICE_RANGES.map((range, index) => (
                  <label key={range.label} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer py-0.5">
                    <input
                      type="radio"
                      name="price"
                      checked={selectedPriceRange === index}
                      onChange={() => {
                        setSelectedPriceRange(index)
                        setCurrentPage(1)
                      }}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span>{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Minimum Rating */}
            <div>
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Minimum Rating</h3>
              <div className="flex flex-wrap gap-1.5">
                {[0, 4, 4.5, 4.8].map((r) => (
                  <Badge
                    key={r}
                    variant={selectedRating === r ? "default" : "outline"}
                    onClick={() => {
                      setSelectedRating(r)
                      setCurrentPage(1)
                    }}
                    className={`cursor-pointer ${
                      selectedRating === r ? "bg-emerald-600 text-white hover:bg-emerald-700" : "hover:bg-slate-100"
                    }`}
                  >
                    {r === 0 ? "Any" : `${r}+ ★`}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <Button
                      key={i + 1}
                      size="sm"
                      variant={currentPage === i + 1 ? "default" : "outline"}
                      onClick={() => setCurrentPage(i + 1)}
                      className={currentPage === i + 1 ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""}
                    >
                      {i + 1}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center px-6">
              <p className="text-lg font-semibold text-slate-900">No products match your current filters</p>
              <p className="mt-1 text-sm text-slate-500">Try clearing a filter or searching a different keyword.</p>
              <Button onClick={clearFilters} className="mt-5 bg-emerald-600 text-white hover:bg-emerald-700">
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AllProductsPage() {
  return (
    <Suspense fallback={<div className="container py-12 text-sm text-slate-500">Loading catalog...</div>}>
      <ProductsCatalogContent />
    </Suspense>
  )
}
