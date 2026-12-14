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
  Globe2,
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
import { RegionCurrencySelector } from "@/components/currency/region-currency-selector"
import { CurrencyAmount } from "@/components/currency/currency-amount"
import { CATEGORIES } from "@/lib/data/products"

export default function Header() {
  const router = useRouter()
  const { cartCount } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const { wishlistCount } = useWishlist()
  const { openPlatformSupport } = useSupportChat()

  const [searchQuery, setSearchQuery] = useState("")
  const [searchDept, setSearchDept] = useState("all")
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery.trim()) params.set("q", searchQuery.trim())
    if (searchDept !== "all") params.set("category", searchDept)
    const qs = params.toString()
    router.push(qs ? `/products?${qs}` : "/products")
  }

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Top Global Marketplace Strip */}
      <div className="bg-[#050914] text-slate-300 text-xs border-b border-white/10">
        <div className="container flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <RegionCurrencySelector />
            <span className="hidden md:flex items-center gap-1.5 font-semibold text-amber-400">
              <Globe2 className="h-3.5 w-3.5" />
              Ships to 45+ Regions
            </span>
            <span className="hidden lg:flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              100% Escrow Buyer Protection
            </span>
            <span className="hidden xl:flex items-center gap-1.5 text-slate-400">
              <Truck className="h-3.5 w-3.5 text-blue-400" />
              Free Express over <CurrencyAmount usd={99} />
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/vendors" className="hidden md:inline-flex items-center gap-1 hover:text-white transition-colors">
              <Store className="h-3.5 w-3.5 text-blue-400" />
              Flagship Vendors
            </Link>
            <Link href="/activity" className="hidden sm:inline-flex items-center gap-1 hover:text-white transition-colors">
              <Activity className="h-3.5 w-3.5 text-amber-400" />
              My Activity
            </Link>
            <Link href="/orders" className="hidden sm:inline hover:text-white transition-colors">
              Track Order
            </Link>
            <button
              type="button"
              onClick={() => openPlatformSupport()}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Headphones className="h-3.5 w-3.5" />
              24/7 Support
            </button>
          </div>
        </div>
      </div>

      {/* Main Midnight Navy Mega-Header */}
      <div className="bg-[#0b132b] text-white">
        <div className="container py-3">
          <div className="flex items-center justify-between gap-3 md:gap-6">
            {/* Mobile Menu Trigger + Logo */}
            <div className="flex items-center gap-2">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-white/10">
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
                      { label: "Super Flash Deals", href: "/flash-sale" },
                      { label: "Flagship Vendors", href: "/vendors" },
                      { label: "Electronics", href: "/products?category=electronics" },
                      { label: "Fashion", href: "/products?category=fashion" },
                      { label: "Home & Living", href: "/products?category=home-living" },
                      { label: "Beauty & Care", href: "/products?category=beauty-wellness" },
                      { label: "Sports & Wellness", href: "/products?category=sports-outdoors" },
                      { label: "My Activity", href: "/activity" },
                      { label: "My Orders", href: "/orders" },
                      { label: "Wishlist", href: "/wishlist" },
                      { label: "Help Center", href: "/support" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>

              <Link href="/" className="shrink-0">
                <Logo showTagline inverted />
              </Link>
            </div>

            {/* Department-Scoped Mega Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-3xl">
              <div className="flex w-full items-center overflow-hidden rounded-xl bg-white ring-2 ring-transparent focus-within:ring-amber-400 transition">
                <select
                  value={searchDept}
                  onChange={(e) => setSearchDept(e.target.value)}
                  aria-label="Search department"
                  className="h-11 border-r border-slate-200 bg-slate-100 px-3 text-xs font-bold text-slate-700 outline-none"
                >
                  <option value="all">All</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 2.5M+ products, brands, and verified multi-vendor stores..."
                  className="h-11 flex-1 border-0 bg-transparent px-4 text-sm text-slate-900 shadow-none focus-visible:ring-0"
                />
                <Button
                  type="submit"
                  className="h-11 rounded-none bg-amber-400 px-5 text-slate-950 font-bold hover:bg-amber-300"
                >
                  <Search className="h-4 w-4 sm:mr-1.5" />
                  <span className="hidden lg:inline">Search</span>
                </Button>
              </div>
            </form>

            {/* Right User Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="[&_button]:text-slate-200 [&_button:hover]:bg-white/10 [&_button:hover]:text-white">
                <NotificationBell />
              </div>

              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-10 gap-2 rounded-xl px-3 text-sm font-medium text-white hover:bg-white/10 hover:text-white">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-slate-950">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="hidden sm:inline max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="font-normal">
                      <p className="text-sm font-semibold">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/activity" className="cursor-pointer">
                        <Activity className="mr-2 h-4 w-4 text-blue-600" /> My Activity Center
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" /> My Account &amp; Security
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
                  className="h-10 gap-2 rounded-xl px-3 text-slate-200 hover:bg-white/10 hover:text-white"
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline text-sm font-semibold">Sign In</span>
                </Button>
              )}

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="relative h-10 w-10 rounded-xl text-slate-200 hover:bg-white/10 hover:text-white"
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

              <Button
                size="sm"
                onClick={() => setIsCartOpen(true)}
                className="relative h-10 gap-2 rounded-xl bg-blue-600 px-3.5 font-bold text-white hover:bg-blue-500"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline text-sm">Cart</span>
                {cartCount > 0 && (
                  <Badge className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 text-[11px] font-black text-slate-950 hover:bg-amber-400">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <form onSubmit={handleSearch} className="mt-3 flex md:hidden">
            <div className="relative flex w-full items-center overflow-hidden rounded-xl bg-white">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products or vendors..."
                className="h-10 w-full border-0 pl-9 pr-16 text-sm text-slate-900 focus-visible:ring-0"
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-1 h-8 rounded-lg bg-amber-400 px-3 text-xs font-bold text-slate-950"
              >
                Go
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Secondary Light Mega-Department Navigation Bar */}
      <div className="hidden lg:block border-b border-slate-200 bg-white">
        <div className="container flex h-11 items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <MegaMenu />
            <Link
              href="/flash-sale"
              className="inline-flex items-center gap-1.5 font-bold text-rose-600 hover:text-rose-700 transition-colors"
            >
              <Flame className="h-4 w-4" />
              Super Flash Deals
            </Link>
            <Link
              href="/vendors"
              className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800 transition-colors"
            >
              <Store className="h-4 w-4" />
              Flagship Stores
            </Link>
            <Link href="/products?category=handicraft" className="font-bold text-emerald-700 hover:text-emerald-800">
              Handicraft
            </Link>
            <Link href="/products?category=electronics" className="font-medium text-slate-700 hover:text-blue-600">
              Electronics
            </Link>
            <Link href="/products?category=fashion" className="font-medium text-slate-700 hover:text-blue-600">
              Fashion
            </Link>
            <Link href="/products?category=home-living" className="font-medium text-slate-700 hover:text-blue-600">
              Home &amp; Living
            </Link>
            <Link href="/products?category=beauty-care" className="font-medium text-slate-700 hover:text-blue-600">
              Beauty &amp; Care
            </Link>
            <Link href="/products?category=sports-wellness" className="font-medium text-slate-700 hover:text-blue-600">
              Sports
            </Link>
            <Link href="/products?category=gifts" className="font-medium text-slate-700 hover:text-blue-600">
              Gifts
            </Link>
          </div>

          <Link href="/support" className="text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors">
            Buyer Protection &amp; Help
          </Link>
        </div>
      </div>

      <CartSheet open={isCartOpen} onOpenChange={setIsCartOpen} />
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </header>
  )
}
