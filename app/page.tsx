import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  Flame,
  Lock,
  RotateCcw,
  Sparkles,
  Award,
  Globe2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { MegaHero } from "@/components/hero/mega-hero"
import { FeaturedProducts } from "@/components/product/featured-products"
import { CategoryShowcase } from "@/components/category-showcase"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { ProductCard } from "@/components/product/product-card"
import { VendorCard } from "@/components/vendor/vendor-card"
import { RecentlyViewed } from "@/components/product/recently-viewed"
import { FlashSaleCountdown } from "@/components/flash-sale/flash-sale-countdown"
import { HandicraftSpotlight } from "@/components/home/handicraft-spotlight"
import { CurrencyAmount } from "@/components/currency/currency-amount"
import { BRAND } from "@/lib/brand"
import { getServerCategories, getServerFeaturedProducts, getServerFlashSaleProducts, getServerProducts, getServerVendors } from "@/lib/server-data"

export const dynamic = "force-dynamic"

const MARQUEE_ITEMS = [
  "GRAM BANGLA HANDICRAFT • WOMEN ARTISANS",
  "SHILPOBARI GRAMIN CRAFTS",
  "TECHNOVA OFFICIAL",
  "URBANTHREAD STUDIO",
  "AURA HOME & LIVING",
  "PUREGLOW BOTANICALS",
  "PEAKPULSE ATHLETICS",
  "100% ESCROW BUYER PROTECTION",
  "EXPRESS GLOBAL FULFILLMENT",
  "24/7 LIVE VENDOR & PLATFORM CHAT",
]

export default async function Home() {
  const [vendors, flashSaleAll, featuredProducts, CATEGORIES, allProducts] = await Promise.all([
    getServerVendors(),
    getServerFlashSaleProducts(),
    getServerFeaturedProducts(8),
    getServerCategories(),
    getServerProducts(),
  ])
  const handicraftProducts = allProducts.filter(
    (p) => p.categorySlug === "handicraft" || p.category.toLowerCase().includes("handicraft"),
  )
  const flashDeals = flashSaleAll.slice(0, 4)

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${BRAND.fullTitle} — Global Marketplace`,
    url: "https://velora.bsellium.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://velora.bsellium.com/products?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {/* Interactive Three.js 3D Global Mega-Marketplace Hero */}
      <MegaHero />

      {/* Animated Global Brand & Trust Marquee */}
      <div className="overflow-hidden border-b border-slate-200 bg-slate-900 py-3 text-xs font-bold tracking-[0.2em] text-slate-300">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 4-Pillar Global Commerce Guarantees */}
      <section className="border-b border-slate-200 bg-white py-6">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Escrow Buyer Protection",
                desc: "Full refund if any vendor order isn't as described",
                tone: "bg-emerald-50 text-emerald-600",
              },
              {
                icon: Truck,
                title: "Global Express Delivery",
                desc: (
                  <>
                    Free tracked shipping on orders over <CurrencyAmount usd={99} />
                  </>
                ),
                tone: "bg-blue-50 text-blue-600",
              },
              {
                icon: RotateCcw,
                title: "30-Day Unified Returns",
                desc: "One-click returns across all 12K+ verified stores",
                tone: "bg-indigo-50 text-indigo-600",
              },
              {
                icon: Headphones,
                title: "24/7 Live Support Chat",
                desc: "Instant platform help & direct seller messaging",
                tone: "bg-amber-50 text-amber-600",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5 rounded-2xl p-2.5">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.tone}`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Shop by Department — Quick Visual Category Strip */}
      <section className="py-10 bg-white border-b border-slate-200/80">
        <div className="container">
          <CategoryShowcase
            title="Shop by Department"
            subtitle={`${CATEGORIES.length} major departments spanning verified global & independent Gram Bangla vendors`}
            categories={CATEGORIES}
          />
        </div>
      </section>

      {/* 5. Super Flash Deals Section with Live Countdown */}
      <section className="py-12 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80">
        <div className="container space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#0b132b] via-indigo-950 to-blue-950 p-6 sm:p-8 text-white shadow-lg">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase text-slate-950 mb-2">
                <Flame className="h-3.5 w-3.5" />
                Super Flash Deals
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Massive Daily Markdowns</h2>
              <p className="mt-1 text-sm text-slate-300">
                Limited-stock verified vendor drops refreshed every 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <FlashSaleCountdown />
              <Button asChild className="bg-amber-400 text-slate-950 hover:bg-amber-300 font-bold h-12 px-6 rounded-xl">
                <Link href="/flash-sale">
                  View All Deals <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flashDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Amazon-Style 4-Card Quad Marketplace Discovery Grid */}
      <section className="py-12 bg-slate-100/80 border-b border-slate-200/80">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Upgrade Your Tech Setup",
                cta: "Shop Electronics",
                href: "/products?category=electronics",
                tiles: [
                  { label: "Smartphones", img: "/modern-smartphone.png", href: "/products?q=phone" },
                  { label: "Keyboards", img: "/mechanical-keyboard.png", href: "/products?q=keyboard" },
                  { label: "ANC Audio", img: "/diverse-people-listening-headphones.png", href: "/products?q=earbuds" },
                  { label: "Desk Mounts", img: "/laptop-stand.jpg", href: "/products?category=electronics" },
                ],
              },
              {
                title: "Refresh Your Home",
                cta: "Explore Home & Living",
                href: "/products?category=home-living",
                tiles: [
                  { label: "Coffee Makers", img: "/modern-coffee-maker.png", href: "/products?q=coffee" },
                  { label: "Espresso", img: "/modern-coffee-machine.png", href: "/products?q=espresso" },
                  { label: "LED Lighting", img: "/modern-desk-lamp.png", href: "/products?q=lamp" },
                  { label: "Cozy Decor", img: "/cozy-living-room.png", href: "/products?category=home-living" },
                ],
              },
              {
                title: "Fashion & Clean Beauty",
                cta: "Browse Style & Care",
                href: "/products?category=fashion",
                tiles: [
                  { label: "Summer Dresses", img: "/floral-dress.png", href: "/products?q=dress" },
                  { label: "Apparel Sets", img: "/diverse-fashion-collection.png", href: "/products?category=fashion" },
                  { label: "Glass Skincare", img: "/beauty-products-collection.png", href: "/products?category=beauty-care" },
                  { label: "Organic Care", img: "/organic-es.png", href: "/products?category=organic-essentials" },
                ],
              },
              {
                title: "Gram Bangla Handicraft",
                cta: "Explore Handicraft",
                href: "/products?category=handicraft",
                tiles: [
                  { label: "Nakshi Kantha", img: "/images/gram-bangla-handicraft-crafts.jpg", href: "/products?category=handicraft&q=kantha" },
                  { label: "Women Artisans", img: "/images/gram-bangla-artisans-showcase.jpg", href: "/vendors/shilpobari-gramin-crafts" },
                  { label: "Artisan Gifts", img: "/gift-items-and-packages.jpg", href: "/products?category=handicraft" },
                  { label: "Organic Crafts", img: "/organic-es.png", href: "/products?category=handicraft" },
                ],
              },
            ].map((quad) => (
              <div
                key={quad.title}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <h2 className="text-lg font-extrabold tracking-tight text-slate-900 mb-4">{quad.title}</h2>
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {quad.tiles.map((tile) => (
                    <Link key={tile.label} href={tile.href} className="group block">
                      <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                        <Image
                          src={tile.img}
                          alt={tile.label}
                          fill
                          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 12vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-slate-700 group-hover:text-blue-600 truncate">
                        {tile.label}
                      </p>
                    </Link>
                  ))}
                </div>
                <Link
                  href={quad.href}
                  className="mt-4 inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  {quad.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Signature Gram Bangla Handicraft Spotlight */}
      <HandicraftSpotlight products={handicraftProducts} />

      {/* 8. Featured Mega-Catalog (Trending Bestsellers) */}
      <section className="py-12 bg-white border-b border-slate-200/80">
        <div className="container space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Trending Across {BRAND.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">Top-rated bestsellers chosen by shoppers worldwide</p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              Browse full catalog <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <FeaturedProducts products={featuredProducts} />
        </div>
      </section>

      {/* 9. Mega-Marketplace Editorial Bento Pavilions */}
      <section className="py-12 bg-slate-100/70">
        <div className="container space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                <Sparkles className="h-3.5 w-3.5" />
                Curated Mega Pavilions
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Explore Flagship Destinations
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              All Departments <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Large Primary Pavilion */}
            <Link
              href="/products?category=electronics"
              className="group relative md:col-span-6 min-h-[280px] overflow-hidden rounded-3xl bg-slate-950 p-7 text-white flex flex-col justify-end shadow-lg"
            >
              <Image
                src="/modern-smartphone.png"
                alt="Flagship Electronics Pavilion"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                  Flagship Tech Hub
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">Next-Gen Electronics &amp; Pro Desk Setups</h3>
                <p className="text-sm text-slate-300 max-w-md">
                  Authorized smartphones, ANC audio, and mechanical keyboards with 24-month warranty.
                </p>
              </div>
            </Link>

            {/* Right 2 Stacked / Split Pavilions */}
            <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Link
                href="/products?category=fashion"
                className="group relative min-h-[280px] overflow-hidden rounded-3xl bg-slate-900 p-6 text-white flex flex-col justify-end shadow-md"
              >
                <Image
                  src="/diverse-fashion-collection.png"
                  alt="Global Fashion Pavilion"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover opacity-65 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">New Season</span>
                  <h3 className="mt-1 text-xl font-extrabold">Global Fashion</h3>
                  <p className="mt-1 text-xs text-slate-200">Trending capsules &amp; everyday wear</p>
                </div>
              </Link>

              <Link
                href="/products?category=home-living"
                className="group relative min-h-[280px] overflow-hidden rounded-3xl bg-slate-900 p-6 text-white flex flex-col justify-end shadow-md"
              >
                <Image
                  src="/modern-coffee-maker.png"
                  alt="Smart Home Pavilion"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover opacity-65 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">Smart Living</span>
                  <h3 className="mt-1 text-xl font-extrabold">Home &amp; Kitchen</h3>
                  <p className="mt-1 text-xs text-slate-200">Barista machines &amp; modern lighting</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Official Flagship Multi-Vendor Stores Pavilion */}
      <section className="py-12 bg-white border-y border-slate-200/80">
        <div className="container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
                <Award className="h-3.5 w-3.5" />
                Vetted Multi-Vendor Network
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Official Flagship Stores
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Direct from verified sellers with guaranteed authenticity, fast dispatch, and live vendor chat.
              </p>
            </div>
            <Link
              href="/vendors"
              className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              Explore all stores <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed Shelf (client-persisted, renders when user has history) */}
      <RecentlyViewed />

      {/* Global Enterprise Trust Band + Newsletter */}
      <section className="py-12 bg-slate-100/70">
        <div className="container space-y-8">
          <div className="rounded-3xl border border-blue-200/70 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/25">
                <Lock className="h-6 w-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                  <Globe2 className="h-3.5 w-3.5" /> Enterprise-Grade Trust
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                  Shop Across Thousands of Sellers With Zero Worry
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-600">
                  Every multi-vendor checkout is 256-bit SSL encrypted with automatic per-vendor tracking, escrow payment
                  protection, and 24/7 live chat support.
                </p>
              </div>
            </div>
            <Button asChild className="shrink-0 bg-slate-900 text-white hover:bg-slate-800 font-semibold">
              <Link href="/support">Visit Trust &amp; Help Center</Link>
            </Button>
          </div>

          <NewsletterSignup />
        </div>
      </section>
    </div>
  )
}
