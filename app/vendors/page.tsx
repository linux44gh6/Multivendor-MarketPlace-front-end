"use client"

import { ShieldCheck } from "lucide-react"
import { VendorCard } from "@/components/vendor/vendor-card"
import { getVendors } from "@/lib/data/vendors"
import { getProductsByVendor } from "@/lib/data/products"

export default function VendorsDirectoryPage() {
  const vendors = getVendors()

  return (
    <div className="container py-10 space-y-8">
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950 p-8 sm:p-10 text-white">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300 mb-3">
          <ShieldCheck className="h-4 w-4" />
          100% Vetted & Verified Multi-Vendor Network
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Verified Stores & Brands</h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-300">
          Every store on E-Mart passes identity verification, fulfillment SLA checks, and carries our 30-day Buyer
          Protection guarantee. Chat directly with any seller before or after you buy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map((vendor) => (
          <VendorCard
            key={vendor.id}
            vendor={vendor}
            productCount={getProductsByVendor(vendor.id).length}
            variant="detailed"
          />
        ))}
      </div>
    </div>
  )
}
