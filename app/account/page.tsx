"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { User, Package, Heart, Headphones, LogOut, ShieldCheck, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/components/auth/auth-provider"
import { useCart } from "@/components/cart/use-cart"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { useToast } from "@/components/ui/use-toast"
import { AuthDialog } from "@/components/auth/auth-dialog"
import { PasswordResetSection } from "@/components/auth/password-reset-section"

export default function AccountPage() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth()
  const { orders } = useCart()
  const { wishlistCount } = useWishlist()
  const { openPlatformSupport } = useSupportChat()
  const { toast } = useToast()

  const [authOpen, setAuthOpen] = useState(false)
  const [name, setName] = useState(user?.name || "")
  const [phone, setPhone] = useState(user?.phone || "")

  if (!isAuthenticated || !user) {
    return (
      <div className="container py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <User className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Sign In to Your Account</h1>
          <p className="mt-2 text-sm text-slate-500">
            Access your saved profile, multi-vendor order tracking, wishlist, and priority support.
          </p>
          <Button onClick={() => setAuthOpen(true)} className="mt-6 w-full bg-emerald-600 text-white hover:bg-emerald-700">
            Sign In / Create Account
          </Button>
          <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
        </div>
      </div>
    )
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile({ name: name || user.name, phone })
    toast({ title: "Profile updated", description: "Your account details have been saved." })
  }

  return (
    <div className="container py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Account</h1>
          <p className="text-sm text-slate-500">Signed in as {user.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild className="bg-emerald-600 text-white hover:bg-emerald-700 gap-2">
            <Link href="/activity">
              <Activity className="h-4 w-4" /> View Activity Center
            </Link>
          </Button>
          <Button variant="outline" onClick={logout} className="gap-2 text-rose-600 hover:text-rose-700">
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          href="/orders"
          className="rounded-2xl border border-slate-200/80 bg-white p-5 hover:border-emerald-300 transition shadow-sm"
        >
          <Package className="h-6 w-6 text-emerald-600 mb-3" />
          <div className="text-2xl font-bold text-slate-900">{orders.length}</div>
          <div className="text-sm text-slate-500">Placed Orders</div>
        </Link>
        <Link
          href="/wishlist"
          className="rounded-2xl border border-slate-200/80 bg-white p-5 hover:border-emerald-300 transition shadow-sm"
        >
          <Heart className="h-6 w-6 text-rose-500 mb-3" />
          <div className="text-2xl font-bold text-slate-900">{wishlistCount}</div>
          <div className="text-sm text-slate-500">Saved Wishlist Items</div>
        </Link>
        <button
          type="button"
          onClick={() => openPlatformSupport()}
          className="text-left rounded-2xl border border-slate-200/80 bg-white p-5 hover:border-emerald-300 transition shadow-sm"
        >
          <Headphones className="h-6 w-6 text-emerald-600 mb-3" />
          <div className="text-lg font-bold text-slate-900">24/7 Live Support</div>
          <div className="text-sm text-slate-500">Open instant support chat</div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <form onSubmit={handleSave} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Profile Details</h2>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-4 w-4" /> Verified Customer
            </span>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="acc-name">Full Name</Label>
            <Input id="acc-name" defaultValue={user.name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="acc-email">Email Address</Label>
            <Input id="acc-email" value={user.email} disabled className="bg-slate-50" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="acc-phone">Phone Number</Label>
            <Input
              id="acc-phone"
              defaultValue={user.phone || ""}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 234-5678"
            />
          </div>
          <Button type="submit" className="bg-emerald-600 text-white hover:bg-emerald-700">
            Save Changes
          </Button>
        </form>

        <PasswordResetSection />
      </div>
    </div>
  )
}
