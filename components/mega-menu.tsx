"use client"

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
import { CATEGORIES } from "@/lib/data/products"
import { getVendors } from "@/lib/data/vendors"

export function MegaMenu() {
  const vendors = getVendors()

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="h-9 gap-1.5 rounded-lg bg-slate-100 px-3 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 data-[state=open]:bg-emerald-50 data-[state=open]:text-emerald-700">
            <LayoutGrid className="h-4 w-4" />
            All Categories
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[680px] grid-cols-3 gap-6 p-6">
              <div className="col-span-2">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Shop by Department
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <NavigationMenuLink key={cat.slug} asChild>
                      <Link
                        href={`/products?category=${cat.slug}`}
                        className="group rounded-xl p-2.5 transition-colors hover:bg-emerald-50"
                      >
                        <div className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700">
                          {cat.name}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1">{cat.description}</p>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
              </div>

              <div className="border-l pl-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Featured Vendors
                </p>
                <ul className="space-y-2">
                  {vendors.map((v) => (
                    <li key={v.id}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={`/vendors/${v.slug}`}
                          className="block rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-emerald-700"
                        >
                          {v.name}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/vendors"
                  className="mt-4 inline-block text-xs font-semibold text-emerald-600 hover:underline"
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
