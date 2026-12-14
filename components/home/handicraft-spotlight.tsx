import Link from "next/link"
import Image from "next/image"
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
    <section
      id="gram-bangla-handicraft"
      className="py-16 bg-gradient-to-br from-[#fdf8f1] via-[#f6faf5] to-[#eef6f0] border-y border-amber-200/70"
    >
      <div className="container space-y-10">
        {/* Story Banner — Keeps the existing Forest Emerald to Warm Terracotta gradient + Framed Artisan Photo */}
        <div className="rounded-3xl bg-gradient-to-r from-[#133826] via-[#194a32] to-[#3f2c1b] p-7 sm:p-10 text-white shadow-xl overflow-hidden relative">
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
            <div className="lg:col-span-7 space-y-4">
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
                <div className="rounded-xl bg-black/20 border border-white/10 px-3 py-2.5">
                  <div className="text-sm sm:text-base font-black text-amber-300">64 Districts</div>
                  <div className="text-[10px] text-emerald-100/75">Nationwide Delivery</div>
                </div>
                <div className="rounded-xl bg-black/20 border border-white/10 px-3 py-2.5">
                  <div className="text-sm sm:text-base font-black text-emerald-300">5% Only</div>
                  <div className="text-[10px] text-emerald-100/75">Artisan Commission</div>
                </div>
                <div className="rounded-xl bg-black/20 border border-white/10 px-3 py-2.5">
                  <div className="text-sm sm:text-base font-black text-white">Direct Pay</div>
                  <div className="text-[10px] text-emerald-100/75">bKash / Bank Payout</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 font-bold shadow-md"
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

            {/* Right Column: Authentic Gram Bangla Rural Women Artisans Photo + Featured Store Overlay */}
            <div className="lg:col-span-5 space-y-3">
              <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border-2 border-amber-300/40 shadow-2xl">
                <Image
                  src="/images/gram-bangla-artisans-showcase.jpg"
                  alt="Bangladeshi rural women artisans hand-stitching Nakshi Kantha with jute baskets and terracotta pottery"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d261a]/95 via-[#0d261a]/25 to-transparent" />

                {/* Top Floating Heritage Badge */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#133826]/90 border border-amber-300/40 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  100% Handmade in Gram Bangla
                </div>

                {/* Bottom Overlay: Featured Women-Led Store */}
                <Link
                  href="/vendors/shilpobari-gramin-crafts"
                  className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/55 hover:bg-black/70 border border-white/15 p-3.5 backdrop-blur-md transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Featured Women-Led Store
                    </div>
                    <div className="text-sm font-extrabold text-white truncate">
                      ShilpoBari Gramin Crafts
                    </div>
                    <p className="text-[11px] text-emerald-100/85 truncate">
                      Led by Rokeya Begum • Jamalpur &amp; Bogura Artisans
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 text-slate-950">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>

              {/* 2 Compact Trust Pills Under the Photo */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 backdrop-blur-xs flex items-start gap-2.5">
                  <HeartHandshake className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Direct Empowerment</div>
                    <p className="text-[10px] text-emerald-100/80 mt-0.5 leading-snug">
                      Rural women own their shop &amp; earn directly.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 backdrop-blur-xs flex items-start gap-2.5">
                  <Award className="h-4 w-4 text-emerald-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Verified Heritage</div>
                    <p className="text-[10px] text-emerald-100/80 mt-0.5 leading-snug">
                      Authentic Kantha, Jute, Clay &amp; Shitalpati.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Editorial Craft Spotlight Strip (Large Heritage Photo + Story Callout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Link
            href="/products?category=handicraft"
            className="group relative lg:col-span-7 min-h-[240px] sm:min-h-[280px] overflow-hidden rounded-3xl border border-amber-200/80 shadow-md"
          >
            <Image
              src="/images/gram-bangla-handicraft-crafts.jpg"
              alt="Traditional Bangladeshi Nakshi Kantha embroidery, terracotta clay pottery, golden jute baskets, and shitalpati mat"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
              <div>
                <span className="inline-block rounded-full bg-amber-400/90 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950">
                  Crafted With Soul
                </span>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-black">
                  Nakshi Kantha, Golden Jute &amp; Terracotta
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 max-w-lg mt-0.5">
                  Every stitch and clay vessel carries centuries of rural Bangladeshi artistry straight to your home.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 border border-white/25 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-sm group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                Shop Crafts <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          <div className="lg:col-span-5 rounded-3xl border border-emerald-200/80 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-800">
                <Store className="h-3.5 w-3.5" />
                For Rural Women Entrepreneurs
              </span>
              <h3 className="text-xl font-black text-slate-900 leading-snug">
                Turn Village Craftsmanship Into a Nationwide Brand
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Are you a women&apos;s craft collective or home artisan in Bangladesh? Launch your
                verified shop on Bsellium Marketplace with just <strong>5% artisan commission</strong>,
                direct bKash/Bank payouts, and nationwide Steadfast courier delivery.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                className="rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
              >
                <a href={VENDOR_SIGNUP_URL} target="_blank" rel="noreferrer">
                  Start Selling Handicrafts
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Link
                href="/vendors/shilpobari-gramin-crafts"
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                Visit ShilpoBari Store →
              </Link>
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
