"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from 'next/navigation'
import { Heart, Search, ShoppingCart, User, ChevronDown } from 'lucide-react'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CartSheet } from "@/components/cart/cart-sheet"
import { useCart } from "@/components/cart/use-cart"
import { MegaMenu } from "@/components/mega-menu"
import { Logo } from "@/components/ui/Logo"
import { AuthDialog } from "../authDiaLouge"


export default function Header() {
  const pathname = usePathname()
  const { items } = useCart()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)

  const isAdminPage = pathname?.startsWith("/admin")

  if (isAdminPage) {
    return <AdminHeader />
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
       <div className="bg-primary text-primary-foreground py-1 text-xs">
        <div className="container flex justify-between items-center">
          <div className="flex items-center">
            <span>Check out our stores ➜</span>
          </div>
          <div className="flex items-center space-x-4">
         
            <Link href="#" className="hover:underline">
              Pix Receipt
            </Link>
            <Link href="#" className="hover:underline">
              Coupons
            </Link>
           
           
            <Link href="#" className="hover:underline">
              Stores
            </Link>
            <Link href="#" className="hover:underline">
              Shelf
            </Link>
            <Link href="#" className="hover:underline">
              Delivery in 3h
            </Link>
            <Link href="#" className="hover:underline">
              Everything Plus
            </Link>
            <Link href="#" className="hover:underline">
              Offers
            </Link>
          </div>
        </div>
      </div>
      {/* Main Header */}
      <div className="container py-2">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo width={140} height={32} />
          </Link>

          {/* Search Bar */}
          <div className="flex-1 mx-6">
            <div className="relative">
              <Input
                type="search"
                placeholder="What are you looking for?"
                className="w-full rounded-full border-zinc-300 pl-4 pr-10 py-2 focus:border-primary focus:ring-primary"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-zinc-400 hover:text-primary"
              >
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAuthDialogOpen(true)}
                className="flex items-center space-x-1 text-xs"
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </div>

            <div className="flex flex-col items-center">
              <Button variant="ghost" size="sm" className="flex items-center space-x-1 text-xs">
                <Heart className="h-4 w-4" />
                <span>Favorites</span>
              </Button>
            </div>

            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center space-x-1 text-xs relative"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Cart</span>
                {items.length > 0 && (
                  <Badge className="absolute -right-1 -top-1 h-4 w-4 rounded-full p-0 flex items-center justify-center bg-primary text-white">
                    {items.length}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex items-center space-x-6 mt-2 text-sm overflow-x-auto pb-2">
          <MegaMenu />
          <Link href="/flash-sale" className="text-zinc-700 hover:text-primary whitespace-nowrap">
            Flash Sales
          </Link>
          <Link href="/products?filter=fashion" className="text-zinc-700 hover:text-primary whitespace-nowrap">
            Fashion
          </Link>
          <Link href="/" className="text-zinc-700 hover:text-primary whitespace-nowrap">
            Home
          </Link>
          <Link href="/products?filter=beauty" className="text-zinc-700 hover:text-primary whitespace-nowrap">
            Skin Care & Beauty
          </Link>
          <Link href="/products?filter=Organic_essentials" className="text-zinc-700 hover:text-primary whitespace-nowrap">
            Organic Essentials
          </Link>
          <Link href="/products?filter=kids" className="text-zinc-700 hover:text-primary whitespace-nowrap">
            Kids
          </Link>
        </nav>
      </div>

      <CartSheet open={isCartOpen} onOpenChange={setIsCartOpen} />
      
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </header>
  )
}

function AdminHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between py-4">
        <Link href="/admin/dashboard" className="flex items-center space-x-2">
          <Logo width={140} height={32} />
          <span className="font-bold">Admin</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/admin/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
            Dashboard
          </Link>
          <Link href="/admin/products" className="text-sm font-medium transition-colors hover:text-primary">
            Products
          </Link>
          <Link href="/admin/orders" className="text-sm font-medium transition-colors hover:text-primary">
            Orders
          </Link>
          <Link href="/admin/customers" className="text-sm font-medium transition-colors hover:text-primary">
            Customers
          </Link>
          <Link href="/admin/settings" className="text-sm font-medium transition-colors hover:text-primary">
            Settings
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link href="/" target="_blank">
            <Button variant="outline" size="sm">
              View Store
            </Button>
          </Link>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
            <span className="sr-only">Profile</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
