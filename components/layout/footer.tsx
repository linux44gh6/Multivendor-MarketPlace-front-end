"use client"

import Link from "next/link"
import {
  ShieldCheck,
  Lock,
  Headphones,
  CreditCard,
  Mail,
  Phone,
  MapPin,
  Store,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Logo } from "@/components/ui/Logo"
import { useSupportChat } from "@/components/support/support-chat-provider"

export default function Footer() {
  const { openPlatformSupport } = useSupportChat()

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand & Trust */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/">
              <Logo showTagline inverted />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              A modern multi-vendor marketplace connecting you with verified independent brands and official stores —
              backed by 100% Buyer Protection, fast fulfillment, and 24/7 live customer care.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Buyer Protection
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">
                <Lock className="h-3.5 w-3.5 text-emerald-400" /> 256-Bit SSL
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">
                <Store className="h-3.5 w-3.5 text-emerald-400" /> Verified Sellers
              </span>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Marketplace</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/flash-sale" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Flash Deals
                </Link>
              </li>
              <li>
                <Link href="/vendors" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Verified Vendors
                </Link>
              </li>
              <li>
                <Link href="/products?category=electronics" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/products?category=fashion" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Fashion & Apparel
                </Link>
              </li>
              <li>
                <Link href="/products?category=home-living" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Home & Living
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Account */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Customer Care</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/activity" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  My Activity Dashboard
                </Link>
              </li>
              <li>
                <Link href="/account" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/orders" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  My Orders & Tracking
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Help Center & Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* 24/7 Support */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Need Help?</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>support@emart-marketplace.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>500 Commerce Way, Austin, TX</span>
              </li>
            </ul>
            <Button
              type="button"
              onClick={() => openPlatformSupport()}
              className="mt-2 w-full bg-emerald-600 text-white hover:bg-emerald-500 gap-2"
              size="sm"
            >
              <Headphones className="h-4 w-4" />
              Start Live Support Chat
            </Button>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} E-Mart Multi-Vendor Marketplace. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <CreditCard className="h-4 w-4 text-emerald-500" />
              Visa • Mastercard • Instant Pay • Bank Transfer
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
