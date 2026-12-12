import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BadgeCheck, Star, MapPin, Truck, Clock, RotateCcw, ChevronLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ProductCard } from "@/components/product/product-card"
import { VendorChatButton } from "@/components/vendor/vendor-chat-button"
import { getServerProductsByVendor, getServerVendorBySlug, getServerVendors } from "@/lib/server-data"

export const revalidate = 60
export const dynamicParams = true

interface VendorStorePageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const vendors = await getServerVendors()
  return vendors.map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: VendorStorePageProps): Promise<Metadata> {
  const vendor = await getServerVendorBySlug(params.slug)
  if (!vendor) return { title: "Store Not Found — E-Mart" }
  return {
    title: `${vendor.name} — Verified Store on E-Mart`,
    description: vendor.description,
  }
}

export default async function VendorStorePage({ params }: VendorStorePageProps) {
  const vendor = await getServerVendorBySlug(params.slug)
  if (!vendor) {
    notFound()
  }

  const vendorProducts = await getServerProductsByVendor(vendor.id, vendor.slug)

  return (
    <div className="container py-8 space-y-8">
      <Link
        href="/vendors"
        className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600"
      >
        <ChevronLeft className="mr-1 h-4 w-4" />
        Back to all verified vendors
      </Link>

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="relative h-44 sm:h-52 bg-slate-900">
          <Image
            src={vendor.banner}
            alt={vendor.name}
            fill
            priority
            sizes="(max-width: 1360px) 100vw, 1360px"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
        </div>

        <div className="p-6 sm:p-8 -mt-14 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-end gap-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg">
                <Image src={vendor.logo} alt={vendor.name} fill sizes="96px" priority className="object-cover" />
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{vendor.name}</h1>
                  {vendor.verified && (
                    <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 gap-1">
                      <BadgeCheck className="h-3.5 w-3.5" /> Verified
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-slate-500 mt-1">{vendor.tagline}</p>
              </div>
            </div>

            <VendorChatButton vendor={{ id: vendor.id, name: vendor.name, slug: vendor.slug }} />
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600">{vendor.description}</p>

          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 pt-5 border-t border-slate-100 text-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
              <span>
                <strong>{vendor.rating}</strong> ({vendor.reviewCount} reviews)
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Truck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>
                <strong>{vendor.shipOnTimeRate}%</strong> On-time shipping
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Clock className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Replies {vendor.responseTime.toLowerCase()}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <MapPin className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Ships from {vendor.location}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50/70 px-4 py-2.5 text-xs text-emerald-800">
            <RotateCcw className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Store Return Policy:</strong> {vendor.returnPolicy}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <h2 className="text-xl font-bold text-slate-900">
          Products from {vendor.name} ({vendorProducts.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {vendorProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 4} />
          ))}
        </div>
      </div>
    </div>
  )
}
