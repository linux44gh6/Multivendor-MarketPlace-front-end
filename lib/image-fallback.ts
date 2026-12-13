/**
 * Smart real-photo resolver for products, categories, and vendors.
 * Ensures NO product card, gallery, category tile, or vendor store ever shows
 * a blank box or generic `/placeholder.svg` when backend images are missing or fail.
 */

const CATEGORY_IMAGES: Record<string, string> = {
  electronics: "/modern-smartphone.png",
  tech: "/electronics-components.png",
  fashion: "/diverse-fashion-collection.png",
  apparel: "/floral-dress.png",
  "home-living": "/cozy-living-room.png",
  home: "/cozy-living-room.png",
  kitchen: "/modern-coffee-maker.png",
  "beauty-care": "/beauty-products-collection.png",
  beauty: "/beauty-products-collection.png",
  skincare: "/beauty-products-collection.png",
  "organic-essentials": "/organic-es.png",
  organic: "/organic-es.png",
  "sports-wellness": "/running-shoes-on-track.png",
  sports: "/sports.png",
  fitness: "/assorted-sports-gear.png",
  kids: "/Kids_category.png",
  gifts: "/gift-items-and-packages.jpg",
}

const KEYWORD_IMAGES: [RegExp, string][] = [
  [/phone|mobile|galaxy|iphone|5g/i, "/modern-smartphone.png"],
  [/keyboard|keycap|rgb/i, "/mechanical-keyboard.png"],
  [/headphone|earbud|audio|speaker|anc|mic/i, "/diverse-people-listening-headphones.png"],
  [/webcam|camera|4k|dock|charger|qi|usb|hub|gadget/i, "/electronics-components.png"],
  [/laptop|stand/i, "/laptop-stand.jpg"],
  [/monitor|arm|mount|screen/i, "/monitor-arm.jpg"],
  [/mouse|pad|desk/i, "/simple-mousepad.png"],
  [/lamp|light|led/i, "/modern-desk-lamp.png"],
  [/espresso/i, "/modern-coffee-machine.png"],
  [/coffee|barista|mug|kitchen/i, "/modern-coffee-maker.png"],
  [/candle|home|decor|living|room|botanical/i, "/cozy-living-room.png"],
  [/dress|floral|skirt/i, "/floral-dress.png"],
  [/fashion|shirt|jacket|wardrobe|cloth|wear|apparel/i, "/diverse-fashion-collection.png"],
  [/skin|serum|cleanser|beauty|glow|cosmetic/i, "/beauty-products-collection.png"],
  [/organic|herbal|oil|wellness|tea/i, "/organic-es.png"],
  [/shoe|sneaker|runner|running|boot/i, "/running-shoes-on-track.png"],
  [/sport|gym|workout|train|fitness/i, "/assorted-sports-gear.png"],
  [/kid|toy|child|baby|play/i, "/Kids_category.png"],
  [/gift|hamper|box|pack/i, "/gift-items-and-packages.jpg"],
]

const REAL_IMAGE_POOL = [
  "/modern-smartphone.png",
  "/mechanical-keyboard.png",
  "/diverse-people-listening-headphones.png",
  "/modern-coffee-maker.png",
  "/modern-desk-lamp.png",
  "/floral-dress.png",
  "/beauty-products-collection.png",
  "/running-shoes-on-track.png",
  "/cozy-living-room.png",
  "/organic-es.png",
  "/gift-items-and-packages.jpg",
  "/laptop-stand.jpg",
  "/monitor-arm.jpg",
  "/assorted-sports-gear.png",
  "/diverse-fashion-collection.png",
]

function hashString(input: string): number {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return hash
}

export function isPlaceholderOrEmpty(src?: string | null): boolean {
  if (!src || typeof src !== "string") return true
  const trimmed = src.trim()
  if (!trimmed) return true
  return (
    trimmed.includes("placeholder.svg") ||
    trimmed.includes("placeholder.jpg") ||
    trimmed.includes("placeholder-logo") ||
    trimmed === "/"
  )
}

export function resolveCategoryImage(categorySlugOrName?: string, currentImage?: string): string {
  if (!isPlaceholderOrEmpty(currentImage)) return currentImage!
  const key = (categorySlugOrName || "").toLowerCase().trim()
  if (CATEGORY_IMAGES[key]) return CATEGORY_IMAGES[key]
  for (const [pattern, img] of KEYWORD_IMAGES) {
    if (pattern.test(key)) return img
  }
  return REAL_IMAGE_POOL[hashString(key || "category") % REAL_IMAGE_POOL.length]
}

export function resolveProductImage(
  name: string,
  categorySlug?: string,
  currentImage?: string
): string {
  if (!isPlaceholderOrEmpty(currentImage)) return currentImage!

  const haystack = `${name} ${categorySlug || ""}`
  for (const [pattern, img] of KEYWORD_IMAGES) {
    if (pattern.test(haystack)) return img
  }

  const catKey = (categorySlug || "").toLowerCase().trim()
  if (CATEGORY_IMAGES[catKey]) return CATEGORY_IMAGES[catKey]

  return REAL_IMAGE_POOL[hashString(name || "product") % REAL_IMAGE_POOL.length]
}

export function resolveProductImages(
  name: string,
  categorySlug?: string,
  images?: string[]
): string[] {
  const valid = (images || []).filter((img) => !isPlaceholderOrEmpty(img))
  if (valid.length > 0) return valid

  const primary = resolveProductImage(name, categorySlug)
  const secondary =
    CATEGORY_IMAGES[(categorySlug || "").toLowerCase()] ||
    REAL_IMAGE_POOL[(hashString(name) + 3) % REAL_IMAGE_POOL.length]

  return primary === secondary ? [primary] : [primary, secondary]
}

export function resolveVendorLogo(name: string, currentLogo?: string): string {
  if (!isPlaceholderOrEmpty(currentLogo)) return currentLogo!
  return resolveProductImage(name, name)
}

export function resolveVendorBanner(name: string, currentBanner?: string): string {
  if (!isPlaceholderOrEmpty(currentBanner)) return currentBanner!
  return "/ecommerce-modern-hero.jpg"
}
