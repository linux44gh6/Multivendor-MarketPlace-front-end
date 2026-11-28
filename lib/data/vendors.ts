import type { Vendor } from "@/lib/types"

export const vendors: Vendor[] = [
  {
    id: "v-technova",
    name: "TechNova Official",
    slug: "technova-official",
    tagline: "Authorized Consumer Electronics & Desk Setups",
    description:
      "TechNova Official specializes in certified electronics, ergonomic workspace accessories, and flagship mobile devices with a 24-month warranty and rapid fulfillment.",
    logo: "/electronics-components.png",
    banner: "/ecommerce-modern-hero.jpg",
    rating: 4.9,
    reviewCount: 1420,
    verified: true,
    location: "Austin, TX",
    joinedDate: "2022-03-15",
    responseTime: "Under 15 mins",
    shipOnTimeRate: 99,
    returnPolicy: "30-day hassle-free returns & 24-month warranty",
    categories: ["Electronics"],
    supportEmail: "support@technova.store",
  },
  {
    id: "v-urbanthread",
    name: "UrbanThread Studio",
    slug: "urbanthread-studio",
    tagline: "Contemporary Apparel & Everyday Essentials",
    description:
      "Curated modern fashion crafted from breathable, ethically sourced fabrics. Designed for comfort, durability, and effortless everyday style.",
    logo: "/diverse-fashion-collection.png",
    banner: "/floral-dress.png",
    rating: 4.8,
    reviewCount: 865,
    verified: true,
    location: "New York, NY",
    joinedDate: "2022-09-01",
    responseTime: "Under 30 mins",
    shipOnTimeRate: 97,
    returnPolicy: "30-day free size exchanges & returns",
    categories: ["Fashion", "Kids", "Gifts"],
    supportEmail: "care@urbanthread.store",
  },
  {
    id: "v-aurahome",
    name: "Aura Home & Living",
    slug: "aura-home-living",
    tagline: "Modern Kitchen, Lighting & Cozy Interiors",
    description:
      "Elevating everyday living spaces with thoughtfully engineered coffee machines, architectural lighting, and minimalist home decor.",
    logo: "/cozy-living-room.png",
    banner: "/modern-coffee-maker.png",
    rating: 4.9,
    reviewCount: 980,
    verified: true,
    location: "Portland, OR",
    joinedDate: "2021-11-20",
    responseTime: "Under 20 mins",
    shipOnTimeRate: 98,
    returnPolicy: "30-day satisfaction guarantee",
    categories: ["Home & Living", "Gifts"],
    supportEmail: "hello@aurahome.store",
  },
  {
    id: "v-pureglow",
    name: "PureGlow Botanicals",
    slug: "pureglow-botanicals",
    tagline: "Dermatologist-Tested Skincare & Organic Care",
    description:
      "Clean, cruelty-free skincare and organic daily essentials formulated with transparent clinical ingredients and recyclable packaging.",
    logo: "/beauty-products-collection.png",
    banner: "/organic-es.png",
    rating: 4.9,
    reviewCount: 1130,
    verified: true,
    location: "San Diego, CA",
    joinedDate: "2023-01-10",
    responseTime: "Under 25 mins",
    shipOnTimeRate: 99,
    returnPolicy: "30-day empty-bottle guarantee",
    categories: ["Beauty & Care", "Organic Essentials"],
    supportEmail: "care@pureglow.store",
  },
  {
    id: "v-peakpulse",
    name: "PeakPulse Athletics",
    slug: "peakpulse-athletics",
    tagline: "Performance Footwear & Fitness Equipment",
    description:
      "Built for runners, gym athletes, and weekend explorers. High-performance gear tested for endurance, comfort, and daily training.",
    logo: "/sports.png",
    banner: "/running-shoes-on-track.png",
    rating: 4.7,
    reviewCount: 640,
    verified: true,
    location: "Denver, CO",
    joinedDate: "2023-04-05",
    responseTime: "Under 30 mins",
    shipOnTimeRate: 96,
    returnPolicy: "30-day wear-test return policy",
    categories: ["Sports & Wellness"],
    supportEmail: "team@peakpulse.store",
  },
]

export function getVendors(): Vendor[] {
  return vendors
}

export function getVendorById(id: string): Vendor | undefined {
  return vendors.find((v) => v.id === id)
}

export function getVendorBySlug(slug: string): Vendor | undefined {
  return vendors.find((v) => v.slug === slug)
}
