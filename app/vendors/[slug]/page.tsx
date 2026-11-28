"use client"

import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { BadgeCheck, Star, MapPin, Truck, Clock, RotateCcw, MessageCircle, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductCard } from "@/components/product/product-card"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { getVendorBySlug } from "@/lib/data/vendors"
import { getProductsByVendor } from "@/lib/data/products"

interface VendorStorePageProps {
  params: {
    slug: string
  }
}

export default function VendorStorePage({ params }: VendorStorePageProps) {
  const vendor = getVendorBySlug(params.slug)
  const { openVendorChat } = useSupportChat()

  if (!vendor) {
    notFound()
  }

  const vendorProducts = getProductsByVendor(vendor.id)

  return (
    <div className="container py-8 space-y-8">
      <Link
        href="/vendors"
        className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600"
      >
        <ChevronLeft className="mr-1 h-4 w-4" />
        Back to all verified vendors
      </Link>

      {/* Vendor Header Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="relative h-44 sm:h-52 bg-slate-900">
          <Image src={vendor.banner} alt={vendor.name} fill className="object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
        </div>

        <div className="p-6 sm:p-8 -mt-14 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-end gap-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg">
                <Image src={vendor.logo} alt={vendor.name} fill className="object-cover" />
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

            <Button
              type="button"
              onClick={() => openVendorChat(vendor)}
              className="bg-emerald-600 text-white hover:bg-emerald-700 gap-2 h-11 rounded-xl px-5"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with {vendor.name}
            </Button>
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

      {/* Vendor Catalog */}
      <div className="space-y-5">
        <h2 className="text-xl font-bold text-slate-900">
          Products from {vendor.name} ({vendorProducts.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {vendorProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
