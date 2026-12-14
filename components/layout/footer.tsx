"use client"

import Link from "next/link"
import { ShieldCheck, Lock, Headphones, CreditCard, Mail, Phone, MapPin, Store, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Logo } from "@/components/ui/Logo"
import { useSupportChat } from "@/components/support/support-chat-provider"

export default function Footer() {
  const { openPlatformSupport } = useSupportChat()

  return (
    <footer className="bg-[#070d1f] text-slate-300 border-t border-slate-800">
      {/* Amazon-style Back to Top Utility Bar */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex w-full items-center justify-center gap-2 bg-[#132043] py-3 text-xs font-bold tracking-wide text-slate-200 transition hover:bg-[#1a2c5b] hover:text-white"
      >
        <ArrowUp className="h-3.5 w-3.5 text-amber-400" />
        Back to top
      </button>

      <div className="container py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/">
              <Logo showTagline inverted />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              A global-scale multi-vendor marketplace connecting millions of shoppers with verified flagship brands and
              independent sellers — backed by escrow Buyer Protection and 24/7 live customer care.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Buyer Protection
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs font-medium text-blue-300">
                <Lock className="h-3.5 w-3.5" /> 256-Bit SSL
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs font-medium text-amber-300">
                <Store className="h-3.5 w-3.5" /> 12K+ Verified Sellers
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Marketplace</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="text-slate-400 hover:text-amber-400 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/flash-sale" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Super Flash Deals
                </Link>
              </li>
              <li>
                <Link href="/vendors" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Flagship Vendors
                </Link>
              </li>
              <li>
                <Link href="/products?category=electronics" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Electronics &amp; Tech
                </Link>
              </li>
              <li>
                <Link href="/products?category=fashion" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Global Fashion
                </Link>
              </li>
              <li>
                <Link href="/products?category=home-living" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Home &amp; Living
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Customer Care</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/activity" className="text-slate-400 hover:text-amber-400 transition-colors">
                  My Activity Center
                </Link>
              </li>
              <li>
                <Link href="/account" className="text-slate-400 hover:text-amber-400 transition-colors">
                  My Account &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/orders" className="text-slate-400 hover:text-amber-400 transition-colors">
                  My Orders &amp; Tracking
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Help Center &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/policies" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Policies &amp; Legal Center
                </Link>
              </li>
              <li>
                <Link href="/policies#returns" className="text-slate-400 hover:text-amber-400 transition-colors">
                  Return &amp; Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">24/7 Support</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <span>support@emart-marketplace.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <span>500 Global Commerce Plaza, Austin, TX</span>
              </li>
            </ul>
            <Button
              type="button"
              onClick={() => openPlatformSupport()}
              className="mt-2 w-full bg-blue-600 text-white hover:bg-blue-500 gap-2 font-semibold"
              size="sm"
            >
              <Headphones className="h-4 w-4" />
              Start Live Support Chat
            </Button>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© {new Date().getFullYear()} Bsellium Ltd. All rights reserved.</p>
            <Link href="/policies#privacy" className="text-slate-400 hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/policies#terms" className="text-slate-400 hover:text-amber-400 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/policies" className="text-slate-400 hover:text-amber-400 transition-colors">
              All Policies
            </Link>
          </div>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <CreditCard className="h-4 w-4 text-amber-400" />
            SSLCommerz • Visa • Mastercard • Instant Pay • COD
          </span>
        </div>
      </div>
    </footer>
  )
}
