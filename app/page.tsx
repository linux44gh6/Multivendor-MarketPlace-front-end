import { Suspense } from "react"
import Link from "next/link"
import { ArrowRight, Truck, CreditCard, Clock, Shield } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { FeaturedProducts } from "@/components/product/featured-products"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { WritersDayBanner } from "@/components/writers-day-banner"
import { BookRecommendations } from "@/components/book-recommendations"
import { SubloversSection } from "@/components/sublovers-section"
import { WritingSupplies } from "@/components/writing-supplies"
import { FeaturedAuthors } from "@/components/featured-authors"
import { CategoryShowcase } from "@/components/category-showcase"

export default function Home() {
  // Main categories for showcase
  const mainCategories = [
    {
      name: "Fashion",
      slug: "fashion",
      image: "/diverse-fashion-collection.png",
      description: "Fashion and accessories updates",
    },
    {
      name: "Home",
      slug: "home",
      image: "/cozy-living-room.png",
      description: "Home decor and utilities",
    },
    {
      name: "Electronics",
      slug: "electronics",
      image: "/electronics-components.png",
      description: "Technology and gadgets",
    },
    {
      name: "Organic Essentials",
      slug: "Organic_essentials",
      image: "/organic-es.png",
      description: "Office and study supplies",
    },
  ]

  // Secondary categories for showcase
  const secondaryCategories = [
    {
      name: "Kids",
      slug: "kids",
      image: "/placeholder.svg?key=wddz5",
      description: "Toys and kids decorations",
    },
    {
      name: "Sports & Wellness",
      slug: "sports-wellness",
      image: "/placeholder.svg?key=pv2iq",
      description: "Health, relaxation and exercise",
    },
    {
      name: "Entertainment",
      slug: "entertainment",
      image: "/placeholder.svg?key=bu2v6",
      description: "Games and entertainment",
    },
    {
      name: "Gifts",
      slug: "gifts",
      image: "/gift-items-and-packages.jpg",
      description: "Gifts for any occasion",
    },
  ]

  return (
    <main className="flex-1">
      {/* Writer's Day Banner */}
      <div className="bg-zinc-100 py-2 text-center text-sm">
        <span>Writer's Day {new Date().toLocaleDateString()}</span>

      </div>

      {/* Hero Banner - Literature Campaign */}
      <WritersDayBanner />

      {/* Main Categories Showcase */}
      <section className="py-8 bg-white">
        <div className="container">
          <CategoryShowcase title="Main Categories" categories={mainCategories} />
        </div>
      </section>

      {/* Book Recommendations */}
      <section className="py-8 bg-zinc-50">
        <div className="container">
          <BookRecommendations />
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-b py-6 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="flex flex-col items-center text-center p-4">
              <Truck className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium">Free Shipping</h3>
              <p className="text-sm text-muted-foreground">On orders over $199</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <CreditCard className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium">Secure Payment</h3>
              <p className="text-sm text-muted-foreground">Credit card, bank transfer and Pix</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <Clock className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium">Fast Delivery</h3>
              <p className="text-sm text-muted-foreground">Receive within 2 business days</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <Shield className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium">Protected Purchase</h3>
              <p className="text-sm text-muted-foreground">7 days for returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Categories Showcase */}
      <section className="py-8 bg-zinc-50">
        <div className="container">
          <CategoryShowcase title="More Categories" categories={secondaryCategories} />
        </div>
      </section>

      {/* Sublovers Section */}
      <section className="py-8 bg-white">
        <div className="container">
          <SubloversSection />
        </div>
      </section>

      {/* Writing Supplies */}
      <section className="py-8 bg-zinc-50">
        <div className="container">
          <WritingSupplies />
        </div>
      </section>

      {/* Featured Authors */}
      <section className="py-8 bg-white">
        <div className="container">
          <FeaturedAuthors />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-8 bg-zinc-50">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold">Featured Products</h2>
            <Link href="/products" className="text-sm font-medium flex items-center text-primary">
              View all
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <Suspense fallback={<ProductsLoadingSkeleton />}>
            <FeaturedProducts />
          </Suspense>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-8 bg-white">
        <div className="container">
          <NewsletterSignup />
        </div>
      </section>
    </main>
  )
}

function ProductsLoadingSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array(5)
        .fill(null)
        .map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
    </div>
  )
}
