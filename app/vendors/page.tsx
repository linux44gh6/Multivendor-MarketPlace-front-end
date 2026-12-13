import type { Metadata } from "next"
import { ShieldCheck } from "lucide-react"
import { VendorCard } from "@/components/vendor/vendor-card"
import { getServerProducts, getServerVendors } from "@/lib/server-data"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Verified Vendors — E-Mart Marketplace",
  description: "Explore vetted multi-vendor stores with verified ratings, fast shipping, and Buyer Protection.",
}

export default async function VendorsDirectoryPage() {
  const [vendors, products] = await Promise.all([getServerVendors(), getServerProducts()])

  return (
    <div className="container py-10 space-y-8">
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-teal-950 to-indigo-950 p-8 sm:p-10 text-white">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300 mb-3">
          <ShieldCheck className="h-4 w-4" />
          100% Vetted &amp; Verified Multi-Vendor Network
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Verified Stores &amp; Brands</h1>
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
            productCount={products.filter((p) => p.vendorId === vendor.id).length}
            variant="detailed"
          />
        ))}
      </div>
    </div>
  )
}
