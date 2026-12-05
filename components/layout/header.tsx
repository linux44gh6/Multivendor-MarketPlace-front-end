"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Heart,
  Search,
  ShoppingCart,
  User,
  ShieldCheck,
  Headphones,
  Menu,
  Store,
  Flame,
  Package,
  LogOut,
  ChevronDown,
  Truck,
  Activity,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { CartSheet } from "@/components/cart/cart-sheet"
import { useCart } from "@/components/cart/use-cart"
import { useAuth } from "@/components/auth/auth-provider"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { MegaMenu } from "@/components/mega-menu"
import { Logo } from "@/components/ui/Logo"
import { AuthDialog } from "@/components/auth/auth-dialog"
import { NotificationBell } from "@/components/notifications/notification-bell"

export default function Header() {
  const router = useRouter()
  const { cartCount } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const { wishlistCount } = useWishlist()
  const { openPlatformSupport } = useSupportChat()

  const [searchQuery, setSearchQuery] = useState("")
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`)
    } else {
      router.push("/products")
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Trust Bar */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950 text-slate-200 text-xs">
        <div className="container flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Buyer Protection
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <Truck className="h-3.5 w-3.5 text-emerald-400" />
              Free shipping on orders over $99
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/vendors" className="hidden md:inline-flex items-center gap-1 hover:text-white transition-colors">
              <Store className="h-3.5 w-3.5 text-emerald-400" />
              Verified Vendors
            </Link>
            <Link href="/activity" className="hidden sm:inline-flex items-center gap-1 hover:text-white transition-colors">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              My Activity
            </Link>
            <Link href="/orders" className="hidden sm:inline hover:text-white transition-colors">
              Track Order
            </Link>
            <button
              type="button"
              onClick={() => openPlatformSupport()}
              className="inline-flex items-center gap-1.5 font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
            >
              <Headphones className="h-3.5 w-3.5" />
              24/7 Live Support
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="container py-3">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          {/* Mobile Menu Trigger + Logo */}
          <div className="flex items-center gap-2">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader className="text-left pb-4 border-b">
                  <SheetTitle>
                    <Logo showTagline />
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1">
                  {[
                    { label: "All Products", href: "/products" },
                    { label: "Flash Deals", href: "/flash-sale" },
                    { label: "Verified Vendors", href: "/vendors" },
                    { label: "Electronics", href: "/products?category=electronics" },
                    { label: "Fashion", href: "/products?category=fashion" },
                    { label: "Home & Living", href: "/products?category=home-living" },
                    { label: "Beauty & Care", href: "/products?category=beauty-care" },
                    { label: "Sports & Wellness", href: "/products?category=sports-wellness" },
                    { label: "My Activity", href: "/activity" },
                    { label: "My Orders", href: "/orders" },
                    { label: "Wishlist", href: "/wishlist" },
                    { label: "Help Center", href: "/support" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Link href="/" className="shrink-0">
              <Logo showTagline />
            </Link>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative flex w-full items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands, or verified vendors..."
                className="h-11 w-full rounded-full border-slate-200 bg-slate-50 pl-10 pr-24 text-sm transition focus:bg-white focus-visible:ring-emerald-500"
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-1.5 h-8 rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Search
              </Button>
            </div>
          </form>

          {/* Right User Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Notifications (shown when logged in) */}
            <NotificationBell />

            {/* Account */}
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-10 gap-2 rounded-full px-3 text-sm font-medium">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:inline max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel className="font-normal">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/activity" className="cursor-pointer">
                      <Activity className="mr-2 h-4 w-4 text-emerald-600" /> My Activity
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/account" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" /> My Account
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders" className="cursor-pointer">
                      <Package className="mr-2 h-4 w-4" /> My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wishlist" className="cursor-pointer">
                      <Heart className="mr-2 h-4 w-4" /> Wishlist ({wishlistCount})
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600 focus:text-red-600">
                    <LogOut className="mr-2 h-4 w-4" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAuthDialogOpen(true)}
                className="h-10 gap-2 rounded-full px-3 text-slate-700 hover:bg-slate-100"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline text-sm font-medium">Sign In</span>
              </Button>
            )}

            {/* Wishlist */}
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="relative h-10 w-10 rounded-full text-slate-700 hover:bg-slate-100"
            >
              <Link href="/wishlist" aria-label="Wishlist">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <Badge className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white hover:bg-rose-500">
                    {wishlistCount}
                  </Badge>
                )}
              </Link>
            </Button>

            {/* Cart */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCartOpen(true)}
              className="relative h-10 gap-2 rounded-full border-slate-200 px-3.5 font-semibold text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/60"
            >
              <ShoppingCart className="h-4 w-4 text-emerald-600" />
              <span className="hidden sm:inline text-sm">Cart</span>
              {cartCount > 0 && (
                <Badge className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white hover:bg-emerald-600">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <form onSubmit={handleSearch} className="mt-3 flex md:hidden">
          <div className="relative flex w-full items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or vendors..."
              className="h-10 w-full rounded-full border-slate-200 bg-slate-50 pl-10 pr-20 text-sm"
            />
            <Button
              type="submit"
              size="sm"
              className="absolute right-1 h-8 rounded-full bg-emerald-600 px-3 text-xs text-white"
            >
              Go
            </Button>
          </div>
        </form>

        {/* Secondary Category Navigation */}
        <nav className="mt-2.5 hidden lg:flex items-center justify-between border-t border-slate-100 pt-2 text-sm">
          <div className="flex items-center gap-6">
            <MegaMenu />
            <Link
              href="/flash-sale"
              className="inline-flex items-center gap-1.5 font-semibold text-rose-600 hover:text-rose-700 transition-colors"
            >
              <Flame className="h-4 w-4" />
              Flash Deals
            </Link>
            <Link
              href="/vendors"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-emerald-600 transition-colors"
            >
              <Store className="h-4 w-4 text-emerald-600" />
              Verified Vendors
            </Link>
            <Link
              href="/products?category=electronics"
              className="font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Electronics
            </Link>
            <Link
              href="/products?category=fashion"
              className="font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Fashion
            </Link>
            <Link
              href="/products?category=home-living"
              className="font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Home & Living
            </Link>
            <Link
              href="/products?category=beauty-care"
              className="font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Beauty & Care
            </Link>
            <Link
              href="/products?category=sports-wellness"
              className="font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Sports
            </Link>
          </div>

          <Link
            href="/support"
            className="text-xs font-medium text-slate-500 hover:text-emerald-600 transition-colors"
          >
            Help Center & Returns
          </Link>
        </nav>
      </div>

      <CartSheet open={isCartOpen} onOpenChange={setIsCartOpen} />
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </header>
  )
}
