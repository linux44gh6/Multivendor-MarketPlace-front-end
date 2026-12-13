import Link from "next/link"
import { ArrowRight, HeartHandshake, Sparkles, Store, Award, MapPin, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product/product-card"
import type { Product } from "@/lib/types"

const VENDOR_SIGNUP_URL = process.env.NEXT_PUBLIC_ADMIN_URL
  ? `${process.env.NEXT_PUBLIC_ADMIN_URL.replace(/\/$/, "")}/vendor-signup`
  : "http://localhost:3001/vendor-signup"

const CRAFT_ORIGINS = [
  { label: "Jamalpur Nakshi Kantha", href: "/products?category=handicraft&q=kantha" },
  { label: "Faridpur Golden Jute", href: "/products?category=handicraft&q=jute" },
  { label: "Bogura Terracotta", href: "/products?category=handicraft&q=terracotta" },
  { label: "Sylhet Shitalpati", href: "/products?category=handicraft&q=shitalpati" },
]

export function HandicraftSpotlight({ products }: { products: Product[] }) {
  return (
    <section className="py-14 bg-gradient-to-br from-[#fdf8f1] via-[#f6faf5] to-[#eef6f0] border-y border-amber-200/70">
      <div className="container space-y-8">
        {/* Story Banner — Keeps the existing Forest Emerald to Warm Terracotta gradient + subtle woven motif */}
        <div className="rounded-3xl bg-gradient-to-r from-[#133826] via-[#194a32] to-[#3f2c1b] p-7 sm:p-10 text-white shadow-lg overflow-hidden relative">
          {/* Subtle decorative Nakshi-inspired woven dot pattern overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, #fbbf24 1.2px, transparent 0)",
              backgroundSize: "22px 22px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-300/30 px-3.5 py-1 text-xs font-bold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                গ্রাম বাংলার ঐতিহ্য • Gram Bangla Women Artisans
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Handcrafted by Rural Women of Bangladesh
              </h2>

              <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
                Discover authentic <strong>Nakshi Kantha</strong>, golden <strong>Jute</strong>{" "}
                baskets, <strong>Terracotta</strong> pottery, and <strong>Shitalpati</strong> woven
                with generations of heritage. Every purchase empowers rural women entrepreneurs across
                Gram Bangla to run their own independent online store.
              </p>

              {/* Craft Origin Quick-Filter Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {CRAFT_ORIGINS.map((craft) => (
                  <Link
                    key={craft.label}
                    href={craft.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-amber-400/20 border border-white/15 hover:border-amber-300/40 px-3 py-1 text-[11px] font-semibold text-emerald-50 transition-colors"
                  >
                    <MapPin className="h-3 w-3 text-amber-300" />
                    {craft.label}
                  </Link>
                ))}
              </div>

              {/* Impact Highlights Strip */}
              <div className="grid grid-cols-3 gap-3 max-w-lg pt-1">
                <div className="rounded-xl bg-black/15 border border-white/10 px-3 py-2">
                  <div className="text-sm sm:text-base font-black text-amber-300">64 Districts</div>
                  <div className="text-[10px] text-emerald-100/75">Nationwide Delivery</div>
                </div>
                <div className="rounded-xl bg-black/15 border border-white/10 px-3 py-2">
                  <div className="text-sm sm:text-base font-black text-emerald-300">5% Only</div>
                  <div className="text-[10px] text-emerald-100/75">Artisan Commission</div>
                </div>
                <div className="rounded-xl bg-black/15 border border-white/10 px-3 py-2">
                  <div className="text-sm sm:text-base font-black text-white">Direct Pay</div>
                  <div className="text-[10px] text-emerald-100/75">bKash / Bank Payout</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 font-bold"
                >
                  <Link href="/products?category=handicraft">
                    Explore Handicraft Collection
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold"
                >
                  <a href={VENDOR_SIGNUP_URL} target="_blank" rel="noreferrer">
                    <Store className="mr-2 h-4 w-4 text-amber-300" />
                    Open a Handicraft Seller Shop
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 gap-3">
              {/* Featured Rural Women-Led Store Card */}
              <Link
                href="/vendors/shilpobari-gramin-crafts"
                className="group rounded-2xl bg-white/12 hover:bg-white/18 border border-amber-300/30 p-4 backdrop-blur-xs transition-all space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Featured Women-Led Store
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-amber-200 transition-transform group-hover:translate-x-0.5" />
                </div>
                <div className="text-sm font-extrabold text-white">ShilpoBari Gramin Crafts</div>
                <p className="text-[11px] text-emerald-100/80 leading-relaxed">
                  Led by Rokeya Begum • Jamalpur &amp; Bogura artisans crafting Nakshi Kantha, Jute
                  &amp; Terracotta.
                </p>
              </Link>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-xs flex items-start gap-3">
                <HeartHandshake className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Direct Rural Empowerment</div>
                  <p className="text-[11px] text-emerald-100/80 mt-0.5">
                    Gram Bangla women artisans open their own verified vendor shop &amp; earn directly.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-xs flex items-start gap-3">
                <Award className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">100% Authentic Handmade</div>
                  <p className="text-[11px] text-emerald-100/80 mt-0.5">
                    Jamalpur Nakshi Kantha, Sylhet Shitalpati, Bogura Terracotta &amp; Natural Jute.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Handicraft Products Grid */}
        {products.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Featured Gram Bangla Handicrafts
                </h3>
                <p className="text-xs text-slate-500">
                  Live products directly from verified rural women-led stores
                </p>
              </div>
              <Link
                href="/products?category=handicraft"
                className="inline-flex items-center text-xs sm:text-sm font-bold text-emerald-700 hover:underline"
              >
                View all Handicrafts <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
