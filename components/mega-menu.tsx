"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { LayoutGrid } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { marketplaceApi } from "@/lib/api"
import type { MarketplaceCategory, Vendor } from "@/lib/types"

export function MegaMenu() {
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [CATEGORIES, setCategories] = useState<MarketplaceCategory[]>([])
  useEffect(() => {
    marketplaceApi.fetchVendors().then(setVendors).catch(() => {})
    marketplaceApi.fetchCategories().then(setCategories).catch(() => {})
  }, [])

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="h-9 gap-1.5 rounded-lg bg-slate-100 px-3 text-sm font-bold text-slate-900 hover:bg-blue-50 hover:text-blue-700 data-[state=open]:bg-blue-50 data-[state=open]:text-blue-700">
            <LayoutGrid className="h-4 w-4 text-blue-600" />
            All Departments
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[720px] grid-cols-3 gap-6 p-6">
              <div className="col-span-2">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Shop by Department
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <NavigationMenuLink key={cat.slug} asChild>
                      <Link
                        href={`/products?category=${cat.slug}`}
                        className="group rounded-xl p-2.5 transition-colors hover:bg-blue-50"
                      >
                        <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                          {cat.name}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1">{cat.description}</p>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
              </div>

              <div className="border-l pl-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Flagship Stores
                </p>
                <ul className="space-y-1.5">
                  {vendors.map((v) => (
                    <li key={v.id}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={`/vendors/${v.slug}`}
                          className="block rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                        >
                          {v.name}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/vendors"
                  className="mt-4 inline-block text-xs font-bold text-blue-600 hover:underline"
                >
                  Explore all verified stores →
                </Link>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
