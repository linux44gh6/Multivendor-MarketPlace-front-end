"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function MegaMenu() {
  const [open, setOpen] = useState(false)

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger onClick={() => setOpen(!open)} className="text-zinc-700 hover:text-primary">
            Categories <ChevronDown className="ml-1 h-3 w-3" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[800px] grid-cols-4 p-4">
              <CategorySection
                title="Fashion"
                items={[
                  { name: "Fashion Trends", href: "/fashion/trends" },
                  { name: "Sunglasses", href: "/fashion/sunglasses" },
                  { name: "Winter Fashion", href: "/fashion/winter" },
                  { name: "Summer Fashion", href: "/fashion/summer" },
                  { name: "Handbags", href: "/fashion/handbags" },
                  { name: "Backpacks", href: "/fashion/backpacks" },
                  { name: "Accessories", href: "/fashion/accessories" },
                ]}
              />

              <CategorySection
                title="Home"
                items={[
                  { name: "Home Updates", href: "/home/updates" },
                  { name: "Kitchen", href: "/home/kitchen" },
                  { name: "Appliances", href: "/home/appliances" },
                  { name: "Decor", href: "/home/decor" },
                  { name: "Cozy Home", href: "/home/cozy" },
                  { name: "Travel", href: "/home/travel" },
                ]}
              />

              <CategorySection
                title="Electronics"
                items={[
                  { name: "Electronics Updates", href: "/electronics/updates" },
                  { name: "Phone Accessories", href: "/electronics/phone-accessories" },
                  { name: "Headphones", href: "/electronics/headphones" },
                  { name: "Sports Electronics", href: "/electronics/sports" },
                  { name: "Speakers", href: "/electronics/speakers" },
                ]}
              />

              <CategorySection
                title="Stationery"
                items={[
                  { name: "Post-its", href: "/stationery/post-its" },
                  { name: "Pens", href: "/stationery/pens" },
                  { name: "Notebooks", href: "/stationery/notebooks" },
                  { name: "Planners", href: "/stationery/planners" },
                  { name: "Highlighters", href: "/stationery/highlighters" },
                  { name: "Agendas", href: "/stationery/agendas" },
                ]}
              />

              <CategorySection
                title="Kids"
                items={[
                  { name: "Kids Updates", href: "/kids/updates" },
                  { name: "Plushies & Dolls", href: "/kids/plushies" },
                  { name: "Toys", href: "/kids/toys" },
                  { name: "Kids Home Collection", href: "/kids/home" },
                ]}
              />

              <CategorySection
                title="Sports & Wellness"
                items={[
                  { name: "Relaxation Time", href: "/sports-wellness/relax" },
                  { name: "Massage", href: "/sports-wellness/massage" },
                  { name: "Beauty & Hygiene", href: "/sports-wellness/beauty" },
                  { name: "Sports", href: "/sports-wellness/sports" },
                ]}
              />

              <CategorySection
                title="Entertainment"
                items={[
                  { name: "Games & Entertainment", href: "/entertainment/games" },
                  { name: "Puzzles", href: "/entertainment/puzzles" },
                  { name: "Party Games", href: "/entertainment/party-games" },
                  { name: "Fun Items", href: "/entertainment/items" },
                ]}
              />

              <CategorySection
                title="Gifts"
                items={[
                  { name: "For Mom", href: "/gifts/mom" },
                  { name: "For Dad", href: "/gifts/dad" },
                  { name: "For Teachers", href: "/gifts/teachers" },
                  { name: "For Birthdays", href: "/gifts/birthdays" },
                  { name: "Our Kits", href: "/gifts/kits" },
                ]}
              />
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

interface CategorySectionProps {
  title: string
  items: { name: string; href: string }[]
}

function CategorySection({ title, items }: CategorySectionProps) {
  return (
    <div className="p-3">
      <Link href={`/${title.toLowerCase().replace(/\s+/g, "-")}`} className="block font-medium text-primary mb-2">
        {title}
      </Link>
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li key={index}>
            <NavigationMenuLink asChild>
              <Link href={item.href} className="block text-sm text-muted-foreground hover:text-foreground">
                {item.name}
              </Link>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
