import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  Store,
  BadgeCheck,
  Star,
  Flame,
  Lock,
  RotateCcw,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FeaturedProducts } from "@/components/product/featured-products"
import { CategoryShowcase } from "@/components/category-showcase"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { ProductCard } from "@/components/product/product-card"
import { VendorCard } from "@/components/vendor/vendor-card"
import { CATEGORIES } from "@/lib/data/products"
import { getServerFeaturedProducts, getServerFlashSaleProducts, getServerVendors } from "@/lib/server-data"

export const revalidate = 60

export default async function Home() {
  const [vendors, flashSaleAll, featuredProducts] = await Promise.all([
    getServerVendors(),
    getServerFlashSaleProducts(),
    getServerFeaturedProducts(8),
  ])
  const flashDeals = flashSaleAll.slice(0, 4)

  return (
    <div className="flex flex-col">
      {/* Modern High-Trust Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">
        <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="container relative py-14 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Verified Multi-Vendor Marketplace • 100% Buyer Protection
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.08] text-balance">
                Shop Trusted Brands,{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  All In One Place.
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
                Discover curated electronics, fashion, home essentials, and clean beauty directly from verified
                independent stores — with unified checkout, fast delivery, and 24/7 live support.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-xl bg-emerald-500 px-7 text-base font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  <Link href="/products">
                    Explore Marketplace
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-xl border-slate-700 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/vendors">
                    <Store className="mr-2 h-4 w-4 text-emerald-400" />
                    Browse Vendors
                  </Link>
                </Button>
              </div>

              {/* Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-white/10">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">50K+</div>
                  <div className="text-xs text-slate-400">Protected Orders</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">4.9 ★</div>
                  <div className="text-xs text-slate-400">Verified Rating</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">24/7</div>
                  <div className="text-xs text-slate-400">Live Support Chat</div>
                </div>
              </div>
            </div>

            {/* Hero Showcase Visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/60 p-3 shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/ecommerce-modern-hero.jpg"
                    alt="E-Mart Curated Marketplace"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/15 bg-slate-950/80 p-3 backdrop-blur-md">
                    <div>
                      <p className="text-xs font-semibold text-emerald-400">Use Code: WELCOME10</p>
                      <p className="text-sm font-bold text-white">10% Off Your First Order</p>
                    </div>
                    <Button size="sm" asChild className="rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400">
                      <Link href="/flash-sale">Deals</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Buyer Protection Strip */}
      <section className="border-b border-slate-200/80 bg-white py-6">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "100% Buyer Protection",
                desc: "Full refund if item isn't as described",
              },
              {
                icon: Truck,
                title: "Free Fast Shipping",
                desc: "Free standard delivery over $99",
              },
              {
                icon: RotateCcw,
                title: "30-Day Easy Returns",
                desc: "Hassle-free returns across all sellers",
              },
              {
                icon: Headphones,
                title: "24/7 Live Chat Support",
                desc: "Direct platform & vendor messaging",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5 rounded-xl p-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-12 bg-slate-50/60">
        <div className="container">
          <CategoryShowcase
            title="Shop by Category"
            subtitle="Explore handpicked departments from our verified multi-vendor partners"
            categories={CATEGORIES}
          />
        </div>
      </section>

      {/* Flash Deals Section */}
      <section className="py-12 bg-white border-y border-slate-200/70">
        <div className="container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 mb-2">
                <Flame className="h-3.5 w-3.5" />
                Limited-Time Savings
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Today&apos;s Flash Deals</h2>
            </div>
            <Link
              href="/flash-sale"
              className="inline-flex items-center text-sm font-semibold text-rose-600 hover:text-rose-700"
            >
              See all flash deals
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flashDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Verified Multi-Vendor Stores */}
      <section className="py-12 bg-slate-50/70">
        <div className="container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Verified Multi-Vendor Stores</h2>
              <p className="mt-1 text-sm text-slate-500">
                Every seller is vetted for authenticity, on-time fulfillment, and customer satisfaction.
              </p>
            </div>
            <Link
              href="/vendors"
              className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-700"
            >
              All verified stores
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white border-t border-slate-200/70">
        <div className="container space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Featured Products</h2>
              <p className="mt-1 text-sm text-slate-500">Top-rated picks across all verified stores</p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-700"
            >
              Browse full catalog
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <FeaturedProducts products={featuredProducts} />
        </div>
      </section>

      {/* Security & Support Trust Band */}
      <section className="py-12 bg-slate-50/70">
        <div className="container space-y-8">
          <div className="rounded-3xl border border-emerald-200/70 bg-gradient-to-r from-emerald-50 via-white to-teal-50 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20">
                <Lock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Shop With Complete Confidence</h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-600">
                  Every multi-vendor checkout is 256-bit SSL encrypted. Your payment is protected until your items
                  arrive safely, and our 24/7 live support chat is always one click away.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="shrink-0 border-emerald-300 bg-white text-emerald-700 hover:bg-emerald-50">
              <Link href="/support">Visit Help Center</Link>
            </Button>
          </div>

          <NewsletterSignup />
        </div>
      </section>
    </div>
  )
}
