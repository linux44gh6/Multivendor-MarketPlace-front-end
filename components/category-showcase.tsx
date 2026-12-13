"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Cpu,
  Shirt,
  Home,
  Sparkles,
  Leaf,
  Dumbbell,
  Baby,
  Gift,
  LayoutGrid,
} from "lucide-react"
import { resolveCategoryImage } from "@/lib/image-fallback"

interface CategoryItem {
  name: string
  slug: string
  image: string
  description: string
}

interface CategoryShowcaseProps {
  title: string
  subtitle?: string
  categories: CategoryItem[]
}

const DEPARTMENT_META: Record<string, { icon: typeof LayoutGrid; badge: string; accent: string }> = {
  electronics: { icon: Cpu, badge: "Top Tech", accent: "bg-blue-600 text-white" },
  fashion: { icon: Shirt, badge: "New Season", accent: "bg-indigo-600 text-white" },
  "home-living": { icon: Home, badge: "Smart Home", accent: "bg-amber-500 text-slate-950" },
  "beauty-care": { icon: Sparkles, badge: "Clean Care", accent: "bg-rose-500 text-white" },
  "organic-essentials": { icon: Leaf, badge: "100% Organic", accent: "bg-emerald-600 text-white" },
  "sports-wellness": { icon: Dumbbell, badge: "Pro Gear", accent: "bg-cyan-600 text-white" },
  kids: { icon: Baby, badge: "Safe & Fun", accent: "bg-violet-600 text-white" },
  gifts: { icon: Gift, badge: "Curated", accent: "bg-amber-400 text-slate-950" },
}

function DepartmentCard({ category }: { category: CategoryItem }) {
  const fallback = resolveCategoryImage(category.slug || category.name)
  const [imgSrc, setImgSrc] = useState(resolveCategoryImage(category.slug || category.name, category.image))

  const meta = DEPARTMENT_META[category.slug] || {
    icon: LayoutGrid,
    badge: "Featured",
    accent: "bg-blue-600 text-white",
  }
  const Icon = meta.icon

  return (
    <Link
      href={`/products?category=${category.slug}`}
      prefetch
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5"
    >
      {/* Crisp Full-Bleed Department Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          src={imgSrc}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => setImgSrc(fallback)}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

        {/* Top-Left Department Tag */}
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-sm ${meta.accent}`}
        >
          <Icon className="h-3 w-3" />
          {meta.badge}
        </span>
      </div>

      {/* Clean White Structured Footer */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors">
            {category.name}
          </h3>
          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">{category.description}</p>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-bold text-blue-600">
          <span>Shop Department</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}

export function CategoryShowcase({ title, subtitle, categories }: CategoryShowcaseProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
            <LayoutGrid className="h-3.5 w-3.5" />
            All Marketplace Departments
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        <Link
          href="/products"
          className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700"
        >
          Browse all products
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
        {categories.map((category) => (
          <DepartmentCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  )
}
