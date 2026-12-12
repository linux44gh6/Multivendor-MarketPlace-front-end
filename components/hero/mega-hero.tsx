"use client"

import type React from "react"
import { useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  Search,
  ArrowRight,
  Flame,
  Store,
  ShieldCheck,
  Zap,
  TrendingUp,
  ShoppingBag,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CATEGORIES } from "@/lib/data/products"

const Marketplace3DCanvas = dynamic(() => import("@/components/hero/marketplace-3d-canvas"), {
  ssr: false,
})

const TRENDING_TAGS = ["Smartphones", "Mechanical Keyboards", "Skincare Sets", "Running Shoes", "Coffee Makers"]

export function MegaHero() {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [department, setDepartment] = useState("all")

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set("q", query.trim())
    if (department !== "all") params.set("category", department)
    const qs = params.toString()
    router.push(qs ? `/products?${qs}` : "/products")
  }

  return (
    <section className="relative overflow-hidden bg-[#070d1f] text-white border-b border-slate-800">
      {/* Real E-Commerce Marketplace Editorial Photo Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/ecommerce-modern-hero.jpg"
          alt="E-Mart Multi-Vendor Marketplace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25 scale-105"
        />
        {/* Deep Midnight Navy -> Royal Cobalt -> Warm Gold Marketplace Gradient Veil */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050a18]/95 via-[#0b1533]/85 to-[#0d1b3e]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070d1f] via-transparent to-[#050914]/60" />
        {/* Subtle Marketplace Architectural Grid Texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Warm Commerce Ambient Glows */}
      <div className="pointer-events-none absolute -left-24 top-0 h-[380px] w-[380px] rounded-full bg-blue-600/25 blur-[110px]" />
      <div className="pointer-events-none absolute right-10 bottom-0 h-[360px] w-[360px] rounded-full bg-amber-500/15 blur-[110px]" />

      {/* Live Interactive Three.js 3D Shopping Bags & Delivery Parcels */}
      <Marketplace3DCanvas />

      {/* Foreground Content */}
      <div className="container relative z-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Mega-Marketplace Command Center */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/30 bg-slate-900/60 px-4 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              E-MART GLOBAL MULTI-VENDOR MARKETPLACE • 100% BUYER PROTECTION
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl xl:text-6xl leading-[1.06] text-balance">
              Everything You Need,{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">
                Millions of Deals
              </span>{" "}
              From Verified Stores.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-slate-200/90 leading-relaxed">
              Shop flagship electronics, global fashion, smart home, organic beauty, and athletic gear across thousands
              of vetted vendors — unified in one ultra-fast checkout.
            </p>

            {/* Mega Department-Scoped Search Box */}
            <form
              onSubmit={handleHeroSearch}
              className="flex flex-col sm:flex-row items-stretch overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-2xl shadow-slate-950/70"
            >
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                aria-label="Filter by department"
                className="h-11 rounded-xl bg-slate-100 px-3.5 text-xs font-bold text-slate-700 outline-none sm:w-44"
              >
                <option value="all">All Departments</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>

              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 2.5M+ products, flagship brands, or verified stores..."
                  className="h-11 border-0 bg-transparent pl-10 pr-4 text-sm text-slate-900 shadow-none focus-visible:ring-0"
                />
              </div>

              <Button
                type="submit"
                className="h-11 rounded-xl bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-700"
              >
                Search Store
              </Button>
            </form>

            {/* Trending Quick-Search Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-300">
                <TrendingUp className="h-3.5 w-3.5 text-amber-400" />
                Trending:
              </span>
              {TRENDING_TAGS.map((tag) => (
                <Link
                  key={tag}
                  href={`/products?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-white/15 bg-slate-900/50 px-3 py-1 text-slate-200 backdrop-blur-sm transition hover:border-amber-400/60 hover:bg-amber-400/15 hover:text-amber-200"
                >
                  {tag}
                </Link>
              ))}
            </div>

            {/* Enterprise Scale Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/15">
              <div>
                <div className="text-2xl font-black text-white">2.5M+</div>
                <div className="text-xs text-slate-300">Active Products</div>
              </div>
              <div>
                <div className="text-2xl font-black text-amber-400">12K+</div>
                <div className="text-xs text-slate-300">Verified Sellers</div>
              </div>
              <div>
                <div className="text-2xl font-black text-cyan-300">45+</div>
                <div className="text-xs text-slate-300">Delivery Regions</div>
              </div>
              <div>
                <div className="text-2xl font-black text-emerald-400">99.4%</div>
                <div className="text-xs text-slate-300">Protected Delivery</div>
              </div>
            </div>
          </div>

          {/* Right: Visual Marketplace Promo Bento Stack with Real Product Showcase */}
          <div className="lg:col-span-5 space-y-4">
            {/* Primary Super Flash Deal Card with Product Visual */}
            <Link
              href="/flash-sale"
              className="group relative block overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-br from-slate-900/90 via-blue-950/85 to-indigo-950/90 p-5 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-amber-400/70 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-slate-950">
                    <Flame className="h-3.5 w-3.5" />
                    Super Flash Event
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                    Up to <span className="text-amber-400">60% OFF</span> Flagship Drops
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Use <strong className="text-white">WELCOME10</strong> or{" "}
                    <strong className="text-white">SAVE20</strong> at checkout.
                  </p>
                  <div className="pt-1 inline-flex items-center text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                    Shop Flash Deals <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </div>
                </div>

                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-lg hidden sm:block">
                  <Image
                    src="/modern-smartphone.png"
                    alt="Flagship Tech Deal"
                    fill
                    priority
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </Link>

            {/* Two Visual Department Quick-Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/vendors"
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/80 p-4 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-blue-400/60"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/30 text-blue-300">
                    <Store className="h-4 w-4" />
                  </div>
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/15">
                    <Image
                      src="/diverse-fashion-collection.png"
                      alt="Flagship Stores"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-white">Flagship Stores</h3>
                <p className="mt-0.5 text-[11px] text-slate-300">Verified global brands</p>
                <span className="mt-2 inline-flex items-center text-xs font-bold text-blue-300">
                  Browse Vendors →
                </span>
              </Link>

              <Link
                href="/products"
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/80 p-4 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-400/60"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/25 text-emerald-300">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/15">
                    <Image
                      src="/modern-coffee-maker.png"
                      alt="Express Delivery"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-white">Express Global</h3>
                <p className="mt-0.5 text-[11px] text-slate-300">Free shipping over $99</p>
                <span className="mt-2 inline-flex items-center text-xs font-bold text-emerald-300">
                  Shop Catalog →
                </span>
              </Link>
            </div>

            {/* Live Marketplace Trust Strip */}
            <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-slate-900/70 px-4 py-3 text-xs text-slate-200 backdrop-blur-md">
              <span className="flex items-center gap-2 font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Escrow-Protected Multi-Vendor Checkout
              </span>
              <span className="flex items-center gap-1 text-amber-300 font-semibold">
                <ShoppingBag className="h-3.5 w-3.5" /> 3D Live Store
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
