"use client"

import Link from "next/link"
import Image from "next/image"
import { BadgeCheck, Star, MapPin, Truck, Clock, MessageCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { resolveVendorBanner, resolveVendorLogo } from "@/lib/image-fallback"
import type { Vendor } from "@/lib/types"

interface VendorCardProps {
  vendor: Vendor
  productCount?: number
  variant?: "compact" | "detailed"
}

export function VendorCard({ vendor, productCount, variant = "detailed" }: VendorCardProps) {
  const { openVendorChat } = useSupportChat()

  const logoSrc = resolveVendorLogo(vendor.name, vendor.logo)
  const bannerSrc = resolveVendorBanner(vendor.name, vendor.banner)

  if (variant === "compact") {
    return (
      <Link
        href={`/vendors/${vendor.slug}`}
        className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
            <Image src={logoSrc} alt={vendor.name} fill sizes="48px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <h3 className="truncate text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                {vendor.name}
              </h3>
              {vendor.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-600" />}
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-slate-700">{vendor.rating}</span>
              <span>({vendor.reviewCount})</span>
            </div>
          </div>
        </div>
        <p className="mt-3 line-clamp-2 text-xs text-slate-500 leading-relaxed">{vendor.tagline}</p>
        <div className="mt-auto pt-3 flex items-center justify-between border-t border-slate-100 text-[11px]">
          <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
            {vendor.shipOnTimeRate}% On-Time
          </Badge>
          <span className="font-semibold text-emerald-600 group-hover:underline">Visit →</span>
        </div>
      </Link>
    )
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-32 bg-slate-100">
        <Image
          src={bannerSrc}
          alt={vendor.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
        <div className="absolute bottom-3 left-4 flex items-center gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-xl border-2 border-white bg-white shadow">
            <Image src={logoSrc} alt={vendor.name} fill sizes="56px" className="object-cover" />
          </div>
          <div className="text-white">
            <div className="flex items-center gap-1.5">
              <h2 className="font-bold text-base leading-tight">{vendor.name}</h2>
              {vendor.verified && <BadgeCheck className="h-4 w-4 text-emerald-400" />}
            </div>
            <p className="text-xs text-slate-200 flex items-center gap-1 mt-0.5">
              <MapPin className="h-3 w-3" /> {vendor.location}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 space-y-4">
        <p className="text-sm text-slate-600 line-clamp-2">{vendor.description}</p>

        <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-xs">
          <div>
            <div className="flex items-center justify-center gap-1 font-bold text-slate-900">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {vendor.rating}
            </div>
            <div className="text-slate-500 mt-0.5">{vendor.reviewCount} reviews</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 font-bold text-emerald-700">
              <Truck className="h-3.5 w-3.5" /> {vendor.shipOnTimeRate}%
            </div>
            <div className="text-slate-500 mt-0.5">On-time</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 font-bold text-slate-900">
              <Clock className="h-3.5 w-3.5 text-emerald-600" /> {productCount ?? vendor.categories.length}
            </div>
            <div className="text-slate-500 mt-0.5">{productCount !== undefined ? "Products" : "Depts"}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {vendor.categories.map((cat) => (
            <Badge key={cat} variant="secondary" className="text-[11px]">
              {cat}
            </Badge>
          ))}
        </div>

        <div className="mt-auto flex gap-2 pt-2">
          <Button asChild className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700">
            <Link href={`/vendors/${vendor.slug}`}>
              Visit Store <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => openVendorChat(vendor)}
            className="gap-1.5 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4" />
            Chat
          </Button>
        </div>
      </div>
    </div>
  )
}
