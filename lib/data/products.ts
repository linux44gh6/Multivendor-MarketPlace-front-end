import type { Product } from "@/lib/types"
import { getVendorById } from "@/lib/data/vendors"

export const CATEGORIES = [
  {
    name: "Handicraft",
    slug: "handicraft",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80",
    description: "Nakshi Kantha, Jute, Clay & Bamboo crafts by Gram Bangla women artisans",
  },
  {
    name: "Electronics",
    slug: "electronics",
    image: "/electronics-components.png",
    description: "Smartphones, audio, keyboards & desk tech",
  },
  {
    name: "Fashion",
    slug: "fashion",
    image: "/diverse-fashion-collection.png",
    description: "Modern apparel, dresses & everyday accessories",
  },
  {
    name: "Home & Living",
    slug: "home-living",
    image: "/cozy-living-room.png",
    description: "Smart coffee makers, lighting & cozy decor",
  },
  {
    name: "Beauty & Care",
    slug: "beauty-care",
    image: "/beauty-products-collection.png",
    description: "Clean skincare sets & dermatologist-tested care",
  },
  {
    name: "Organic Essentials",
    slug: "organic-essentials",
    image: "/organic-es.png",
    description: "Plant-based wellness & eco-friendly daily goods",
  },
  {
    name: "Sports & Wellness",
    slug: "sports-wellness",
    image: "/sports.png",
    description: "Running shoes, training gear & recovery tools",
  },
  {
    name: "Kids",
    slug: "kids",
    image: "/Kids_category.png",
    description: "Safe playroom favorites & kids essentials",
  },
  {
    name: "Gifts",
    slug: "gifts",
    image: "/gift-items-and-packages.jpg",
    description: "Curated gift boxes for every celebration",
  },
]

export const products: Product[] = [
  {
    id: "prod-1",
    name: "NovaPhone Pro 5G (256GB)",
    slug: "novaphone-pro-5g",
    description:
      "Flagship 6.5-inch 120Hz AMOLED smartphone with a pro-grade 64MP OIS triple camera, 5000mAh all-day battery, and ultra-fast 65W charging.",
    price: 599.0,
    comparePrice: 699.0,
    isOnSale: true,
    salePrice: 549.0,
    images: ["/modern-smartphone.png", "/electronics-components.png"],
    category: "Electronics",
    categorySlug: "electronics",
    rating: 4.9,
    reviewCount: 218,
    isNew: true,
    isFeatured: true,
    stock: 34,
    sku: "TN-NP5G-256",
    brand: "TechNova",
    vendorId: "v-technova",
    weight: 0.21,
    dimensions: { width: 7.4, height: 15.8, length: 0.8 },
    features: [
      "6.5-inch 120Hz LTPO AMOLED display",
      "64MP OIS triple-lens camera system",
      "5000mAh battery with 65W fast charge",
      "256GB UFS 3.1 storage + Dual 5G SIM",
    ],
    tags: ["smartphone", "5g", "mobile", "electronics", "camera"],
    variants: [
      { label: "Color", options: ["Obsidian Black", "Titanium Silver", "Emerald Teal"] },
      { label: "Storage", options: ["128GB", "256GB", "512GB"] },
    ],
    reviews: [
      {
        id: "r1",
        author: "Daniel Brooks",
        rating: 5,
        date: "2026-10-14",
        comment: "Incredible display and battery easily lasts two days. Arrived in 48 hours from TechNova.",
        verifiedPurchase: true,
      },
      {
        id: "r2",
        author: "Priya Nair",
        rating: 5,
        date: "2026-10-02",
        comment: "Camera sharpness in low light blew me away. Great value for the price.",
        verifiedPurchase: true,
      },
    ],
  },
  {
    id: "prod-2",
    name: "TactilePro Mechanical Keyboard (RGB)",
    slug: "tactilepro-mechanical-keyboard",
    description:
      "Hot-swappable wireless mechanical keyboard with gasket-mounted acoustics, PBT double-shot keycaps, and multi-device Bluetooth 5.3 + 2.4GHz connectivity.",
    price: 129.99,
    comparePrice: 159.99,
    isOnSale: true,
    salePrice: 109.99,
    images: ["/mechanical-keyboard.png", "/simple-mousepad.png"],
    category: "Electronics",
    categorySlug: "electronics",
    rating: 4.8,
    reviewCount: 164,
    isNew: true,
    isFeatured: true,
    stock: 52,
    sku: "TN-KB-75RGB",
    brand: "TechNova",
    vendorId: "v-technova",
    weight: 0.92,
    dimensions: { width: 32.5, height: 3.8, length: 13.8 },
    features: [
      "Hot-swappable 5-pin tactile switches",
      "Tri-mode: USB-C, 2.4GHz wireless & Bluetooth 5.3",
      "4000mAh rechargeable battery",
      "Mac & Windows compatible keycaps included",
    ],
    tags: ["keyboard", "mechanical", "gaming", "workspace", "electronics"],
    variants: [{ label: "Switch Type", options: ["Tactile Brown", "Linear Red", "Silent Cream"] }],
    reviews: [
      {
        id: "r3",
        author: "Alex Mercer",
        rating: 5,
        date: "2026-11-01",
        comment: "Sounds super creamy right out of the box. Best sub-$120 keyboard I have owned.",
        verifiedPurchase: true,
      },
    ],
  },
  {
    id: "prod-3",
    name: "Studio ANC Wireless Headphones",
    slug: "studio-anc-wireless-headphones",
    description:
      "Adaptive hybrid noise-canceling over-ear headphones with 45-hour battery life, plush memory-foam earcups, and crystal-clear dual-mic calls.",
    price: 189.0,
    comparePrice: 229.0,
    isOnSale: true,
    salePrice: 159.0,
    images: ["/diverse-people-listening-headphones.png", "/electronics-components.png"],
    category: "Electronics",
    categorySlug: "electronics",
    rating: 4.9,
    reviewCount: 192,
    isFeatured: true,
    stock: 28,
    sku: "TN-HD-ANC45",
    brand: "TechNova",
    vendorId: "v-technova",
    weight: 0.27,
    dimensions: { width: 17.5, height: 20.0, length: 8.5 },
    features: [
      "42dB Hybrid Active Noise Cancellation",
      "45 hours playtime (ANC on)",
      "Multipoint Bluetooth 5.3 connection",
      "Foldable hard-shell travel case included",
    ],
    tags: ["headphones", "audio", "wireless", "anc", "electronics"],
    variants: [{ label: "Finish", options: ["Matte Black", "Warm Sand", "Midnight Navy"] }],
  },
  {
    id: "prod-4",
    name: "AeroRise Aluminum Laptop Stand",
    slug: "aerorise-aluminum-laptop-stand",
    description:
      "Precision-milled anodized aluminum laptop stand engineered for ergonomic eye-level posture and superior airflow cooling for 11–17 inch laptops.",
    price: 49.99,
    images: ["/laptop-stand.jpg", "/monitor-arm.jpg"],
    category: "Electronics",
    categorySlug: "electronics",
    rating: 4.7,
    reviewCount: 95,
    isFeatured: false,
    stock: 76,
    sku: "TN-LS-ALU01",
    brand: "TechNova",
    vendorId: "v-technova",
    weight: 0.85,
    dimensions: { width: 25.0, height: 15.0, length: 22.0 },
    features: [
      "CNC anodized aerospace aluminum",
      "Non-slip silicone protective pads",
      "Open back design improves laptop cooling",
      "Supports laptops up to 17 inches",
    ],
    tags: ["laptop stand", "ergonomic", "desk", "workspace", "electronics"],
  },
  {
    id: "prod-5",
    name: "FlexArm Gas-Spring Monitor Mount",
    slug: "flexarm-gas-spring-monitor-mount",
    description:
      "Heavy-duty articulated gas-spring monitor arm supporting displays up to 34 inches with hidden cable management and C-clamp desk installation.",
    price: 79.99,
    comparePrice: 99.99,
    isOnSale: true,
    salePrice: 69.99,
    images: ["/monitor-arm.jpg", "/laptop-stand.jpg"],
    category: "Electronics",
    categorySlug: "electronics",
    rating: 4.8,
    reviewCount: 112,
    isFeatured: false,
    stock: 41,
    sku: "TN-MA-GS34",
    brand: "TechNova",
    vendorId: "v-technova",
    weight: 2.9,
    dimensions: { width: 42.0, height: 14.0, length: 18.0 },
    features: [
      "Fits 17\" to 34\" VESA monitors (75x75 & 100x100)",
      "360° rotation, +90°/-45° tilt, 180° swivel",
      "Integrated cable routing channels",
      "Tool-free tension adjustment",
    ],
    tags: ["monitor arm", "desk setup", "ergonomic", "electronics"],
  },
  {
    id: "prod-6",
    name: "Velocity Air Running Shoes",
    slug: "velocity-air-running-shoes",
    description:
      "Ultra-responsive road running shoes featuring engineered mesh ventilation, dual-density foam cushioning, and high-grip carbon-rubber outsoles.",
    price: 119.0,
    comparePrice: 149.0,
    isOnSale: true,
    salePrice: 99.0,
    images: ["/running-shoes-on-track.png", "/assorted-sports-gear.png"],
    category: "Sports & Wellness",
    categorySlug: "sports-wellness",
    rating: 4.8,
    reviewCount: 143,
    isNew: true,
    isFeatured: true,
    stock: 22,
    sku: "PP-RUN-VA01",
    brand: "PeakPulse",
    vendorId: "v-peakpulse",
    weight: 0.28,
    dimensions: { width: 11.0, height: 10.0, length: 30.0 },
    features: [
      "Breathable engineered knit upper",
      "Responsive energy-return midsole",
      "High-traction all-weather rubber outsole",
      "Featherweight 245g per shoe",
    ],
    tags: ["running shoes", "sneakers", "sports", "fitness", "footwear"],
    variants: [
      { label: "Size (US)", options: ["8", "9", "10", "11", "12"] },
      { label: "Color", options: ["Graphite / Volt", "Cloud White", "Cobalt Blue"] },
    ],
  },
  {
    id: "prod-7",
    name: "ProActive Home Training Bundle",
    slug: "proactive-home-training-bundle",
    description:
      "Complete resistance & mobility training kit with fabric resistance bands, speed jump rope, recovery foam roller, and waterproof gym carry bag.",
    price: 84.5,
    images: ["/assorted-sports-gear.png", "/sports.png"],
    category: "Sports & Wellness",
    categorySlug: "sports-wellness",
    rating: 4.6,
    reviewCount: 78,
    isFeatured: false,
    stock: 39,
    sku: "PP-KIT-PRO8",
    brand: "PeakPulse",
    vendorId: "v-peakpulse",
    weight: 1.8,
    dimensions: { width: 35.0, height: 16.0, length: 16.0 },
    features: [
      "3-level non-slip woven resistance bands",
      "High-density deep tissue recovery roller",
      "Weighted tangle-free jump rope",
      "Compact travel duffel included",
    ],
    tags: ["fitness", "workout", "sports", "wellness", "gym"],
  },
  {
    id: "prod-8",
    name: "BaristaCraft Programmable Coffee Maker",
    slug: "baristacraft-programmable-coffee-maker",
    description:
      "Precision thermal drip coffee maker with 24-hour programmable brew timer, bloom-cycle extraction, and brushed stainless steel carafe.",
    price: 149.0,
    comparePrice: 179.0,
    isOnSale: true,
    salePrice: 129.0,
    images: ["/modern-coffee-maker.png", "/modern-coffee-machine.png"],
    category: "Home & Living",
    categorySlug: "home-living",
    rating: 4.9,
    reviewCount: 204,
    isNew: true,
    isFeatured: true,
    stock: 19,
    sku: "AH-CF-BC12",
    brand: "Aura Home",
    vendorId: "v-aurahome",
    weight: 2.6,
    dimensions: { width: 20.0, height: 34.0, length: 24.0 },
    features: [
      "12-cup double-wall thermal carafe",
      "Specialty bloom-cycle flavor extraction",
      "24-hour digital programmable timer",
      "Reusable gold-tone permanent filter",
    ],
    tags: ["coffee maker", "kitchen", "appliances", "home"],
    variants: [{ label: "Finish", options: ["Brushed Steel", "Matte Black"] }],
  },
  {
    id: "prod-9",
    name: "Lumina Minimalist LED Desk Lamp",
    slug: "lumina-minimalist-led-desk-lamp",
    description:
      "Eye-care architectural LED desk lamp with stepless dimming, 5 color temperatures, integrated Qi wireless phone charger, and aluminum swing arm.",
    price: 64.99,
    images: ["/modern-desk-lamp.png", "/cozy-living-room.png"],
    category: "Home & Living",
    categorySlug: "home-living",
    rating: 4.8,
    reviewCount: 131,
    isFeatured: true,
    stock: 47,
    sku: "AH-DL-LUM5",
    brand: "Aura Home",
    vendorId: "v-aurahome",
    weight: 1.2,
    dimensions: { width: 18.0, height: 44.0, length: 18.0 },
    features: [
      "CRI 95+ flicker-free eye protection LED",
      "5 color modes (2700K–6500K) & touch dimmer",
      "Built-in 15W Qi wireless charging base",
      "Memory function remembers last brightness",
    ],
    tags: ["desk lamp", "lighting", "home office", "home"],
    variants: [{ label: "Finish", options: ["Matte White", "Charcoal Gray"] }],
  },
  {
    id: "prod-10",
    name: "EspressoCore Compact Espresso Machine",
    slug: "espressocore-compact-espresso-machine",
    description:
      "20-bar Italian-pump espresso machine with rapid thermoblock heating and stainless steel microfoam steam wand for cafe-grade lattes at home.",
    price: 279.0,
    comparePrice: 329.0,
    isOnSale: true,
    salePrice: 239.0,
    images: ["/modern-coffee-machine.png", "/modern-coffee-maker.png"],
    category: "Home & Living",
    categorySlug: "home-living",
    rating: 4.9,
    reviewCount: 89,
    isFeatured: false,
    stock: 14,
    sku: "AH-ES-20B",
    brand: "Aura Home",
    vendorId: "v-aurahome",
    weight: 4.1,
    dimensions: { width: 16.0, height: 31.0, length: 32.0 },
    features: [
      "20-bar high-pressure extraction pump",
      "30-second rapid thermoblock heat-up",
      "Commercial-style swivel steam wand",
      "Removable 1.2L transparent water tank",
    ],
    tags: ["espresso", "coffee", "kitchen", "home"],
  },
  {
    id: "prod-11",
    name: "Botanical Summer Floral Midi Dress",
    slug: "botanical-summer-floral-midi-dress",
    description:
      "Breathable organic cotton-linen midi dress with hand-illustrated botanical print, flattering cinched waist, and hidden side pockets.",
    price: 78.0,
    comparePrice: 98.0,
    isOnSale: true,
    salePrice: 64.0,
    images: ["/floral-dress.png", "/diverse-fashion-collection.png"],
    category: "Fashion",
    categorySlug: "fashion",
    rating: 4.8,
    reviewCount: 118,
    isNew: true,
    isFeatured: true,
    stock: 26,
    sku: "UT-DR-FLM2",
    brand: "UrbanThread",
    vendorId: "v-urbanthread",
    weight: 0.32,
    dimensions: { width: 32.0, height: 3.0, length: 42.0 },
    features: [
      "70% organic cotton, 30% breathable linen",
      "Hidden deep side pockets",
      "Adjustable tie waist for custom fit",
      "Pre-washed for softness & zero shrinkage",
    ],
    tags: ["dress", "floral", "fashion", "summer", "women"],
    variants: [
      { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      { label: "Print", options: ["Sage Meadow", "Rose Terracotta"] },
    ],
  },
  {
    id: "prod-12",
    name: "Everyday Capsule Wardrobe Set",
    slug: "everyday-capsule-wardrobe-set",
    description:
      "Curated 3-piece minimalist essentials bundle featuring a heavyweight organic tee, tailored relaxed overshirt, and stretch-woven tote.",
    price: 115.0,
    images: ["/diverse-fashion-collection.png", "/floral-dress.png"],
    category: "Fashion",
    categorySlug: "fashion",
    rating: 4.7,
    reviewCount: 64,
    isFeatured: false,
    stock: 30,
    sku: "UT-CAP-3PC",
    brand: "UrbanThread",
    vendorId: "v-urbanthread",
    weight: 0.8,
    dimensions: { width: 35.0, height: 6.0, length: 40.0 },
    features: [
      "100% GOTS-certified organic cotton",
      "Tailored relaxed modern fit",
      "Reinforced double-stitched seams",
      "Ethically manufactured",
    ],
    tags: ["fashion", "apparel", "bundle", "minimalist"],
    variants: [{ label: "Size", options: ["S", "M", "L", "XL"] }],
  },
  {
    id: "prod-13",
    name: "PureGlow 4-Step Glass Skin Kit",
    slug: "pureglow-4-step-glass-skin-kit",
    description:
      "Complete dermatologist-tested daily skincare routine: gentle amino cleanser, hyaluronic hydrating toner, niacinamide glow serum, and barrier cream.",
    price: 89.0,
    comparePrice: 112.0,
    isOnSale: true,
    salePrice: 74.0,
    images: ["/beauty-products-collection.png", "/organic-es.png"],
    category: "Beauty & Care",
    categorySlug: "beauty-care",
    rating: 4.9,
    reviewCount: 256,
    isNew: true,
    isFeatured: true,
    stock: 61,
    sku: "PG-SK-4STEP",
    brand: "PureGlow",
    vendorId: "v-pureglow",
    weight: 0.65,
    dimensions: { width: 22.0, height: 10.0, length: 18.0 },
    features: [
      "Dermatologist-tested for sensitive skin",
      "Fragrance-free, paraben-free & vegan",
      "Visible hydration boost within 7 days",
      "Full 60-day supply in recyclable glass",
    ],
    tags: ["skincare", "beauty", "serum", "hydration", "vegan"],
    reviews: [
      {
        id: "r4",
        author: "Elena Rostova",
        rating: 5,
        date: "2026-11-10",
        comment: "My sensitive skin loves this kit. No irritation at all and my skin looks noticeably brighter.",
        verifiedPurchase: true,
      },
    ],
  },
  {
    id: "prod-14",
    name: "Organic Botanical Wellness Box",
    slug: "organic-botanical-wellness-box",
    description:
      "Cold-pressed organic botanical oils, herbal bath salts, and bamboo self-care essentials sourced from certified sustainable farms.",
    price: 54.0,
    images: ["/organic-es.png", "/beauty-products-collection.png"],
    category: "Organic Essentials",
    categorySlug: "organic-essentials",
    rating: 4.8,
    reviewCount: 97,
    isFeatured: true,
    stock: 44,
    sku: "PG-ORG-BOX1",
    brand: "PureGlow",
    vendorId: "v-pureglow",
    weight: 0.9,
    dimensions: { width: 24.0, height: 10.0, length: 24.0 },
    features: [
      "USDA Certified Organic botanical ingredients",
      "Plastic-free compostable packaging",
      "Includes lavender, eucalyptus & jojoba blends",
      "Ideal for daily relaxation & gifting",
    ],
    tags: ["organic", "wellness", "botanical", "eco-friendly"],
  },
  {
    id: "prod-15",
    name: "Kids Creative Playroom Starter Set",
    slug: "kids-creative-playroom-starter-set",
    description:
      "Non-toxic wooden learning toys, soft organic cotton storage basket, and interactive storybook collection crafted for ages 3–8.",
    price: 68.0,
    images: ["/Kids_category.png", "/gift-items-and-packages.jpg"],
    category: "Kids",
    categorySlug: "kids",
    rating: 4.9,
    reviewCount: 83,
    isNew: true,
    isFeatured: false,
    stock: 35,
    sku: "UT-KID-PLAY1",
    brand: "UrbanThread Kids",
    vendorId: "v-urbanthread",
    weight: 1.5,
    dimensions: { width: 30.0, height: 22.0, length: 28.0 },
    features: [
      "ASTM & CPSIA safety certified",
      "Water-based non-toxic finishes",
      "Encourages STEM & creative play",
      "Includes washable cotton organizer",
    ],
    tags: ["kids", "toys", "wooden", "educational"],
  },
  {
    id: "prod-16",
    name: "Signature Celebration Gift Hamper",
    slug: "signature-celebration-gift-hamper",
    description:
      "Luxury ready-to-gift hamper featuring artisan candle, specialty coffee roast, ceramic mug, and personalized greeting card in a magnetic keepsake box.",
    price: 72.0,
    comparePrice: 88.0,
    isOnSale: true,
    salePrice: 59.0,
    images: ["/gift-items-and-packages.jpg", "/cozy-living-room.png"],
    category: "Gifts",
    categorySlug: "gifts",
    rating: 4.9,
    reviewCount: 129,
    isFeatured: true,
    stock: 48,
    sku: "AH-GFT-SIG1",
    brand: "Aura Home",
    vendorId: "v-aurahome",
    weight: 1.4,
    dimensions: { width: 28.0, height: 12.0, length: 28.0 },
    features: [
      "Premium magnetic keepsake gift box",
      "Hand-poured soy wax cedar & vanilla candle",
      "Single-origin artisan coffee & ceramic mug",
      "Complimentary custom gift note",
    ],
    tags: ["gifts", "hamper", "celebration", "home"],
  },
]

export function getProducts(limit?: number): Product[] {
  return limit ? products.slice(0, limit) : products
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(categorySlug: string, limit?: number): Product[] {
  const normalized = categorySlug.toLowerCase()
  const filtered = products.filter(
    (p) => p.categorySlug.toLowerCase() === normalized || p.category.toLowerCase() === normalized
  )
  return limit ? filtered.slice(0, limit) : filtered
}

export function getProductsByVendor(vendorId: string): Product[] {
  return products.filter((p) => p.vendorId === vendorId)
}

export function getRelatedProducts(categorySlug: string, currentProductId: string, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => (p.categorySlug === categorySlug || p.category === categorySlug) && p.id !== currentProductId
  )
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit)
  const fallback = products.filter((p) => p.id !== currentProductId && !sameCategory.some((s) => s.id === p.id))
  return [...sameCategory, ...fallback].slice(0, limit)
}

export function getFeaturedProducts(limit = 8): Product[] {
  const featured = products.filter((p) => p.isFeatured)
  return featured.slice(0, limit)
}

export function getFlashSaleProducts(): Product[] {
  return products.filter((p) => p.isOnSale && p.salePrice)
}

export function searchProducts(query: string): Product[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return products
  return products.filter((p) => {
    const vendor = getVendorById(p.vendorId)
    const text = `${p.name} ${p.description} ${p.category} ${p.brand} ${vendor?.name ?? ""} ${p.tags.join(" ")}`.toLowerCase()
    return terms.every((t) => text.includes(t))
  })
}
