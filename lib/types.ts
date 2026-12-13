export interface Vendor {
  id: string
  name: string
  slug: string
  tagline: string
  description: string
  logo: string
  banner: string
  rating: number
  reviewCount: number
  verified: boolean
  location: string
  joinedDate: string
  responseTime: string
  shipOnTimeRate: number
  returnPolicy: string
  categories: string[]
  supportEmail: string
}

export interface ProductReview {
  id: string
  author: string
  rating: number
  date: string
  comment: string
  verifiedPurchase: boolean
}

export interface ProductVariant {
  label: string
  options: string[]
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  category: string
  categorySlug: string
  rating: number
  reviewCount: number
  isNew?: boolean
  isOnSale?: boolean
  salePrice?: number
  isFeatured?: boolean
  stock: number
  sku: string
  brand: string
  vendorId: string
  vendorName?: string
  vendorSlug?: string
  weight: number
  dimensions: {
    width: number
    height: number
    length: number
  }
  features: string[]
  tags: string[]
  variants?: ProductVariant[]
  reviews?: ProductReview[]
}

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
  slug: string
  vendorId: string
  vendorName: string
  vendorSlug: string
  selectedVariant?: string
}

export interface VendorCartGroup {
  vendorId: string
  vendorName: string
  vendorSlug: string
  items: CartItem[]
  subtotal: number
}

export interface ShippingAddress {
  fullName: string
  email: string
  phone: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface VendorSubOrder {
  subOrderId: string
  vendorId: string
  vendorName: string
  vendorSlug: string
  status: "processing" | "confirmed" | "shipped" | "delivered"
  trackingCode: string
  estimatedDelivery: string
  items: CartItem[]
  subtotal: number
  shippingFee: number
}

export interface Order {
  id: string
  createdAt: string
  status: "processing" | "confirmed" | "shipped" | "delivered"
  paymentMethod: string
  shippingMethod: "standard" | "express"
  address: ShippingAddress
  subtotal: number
  shippingTotal: number
  discount: number
  total: number
  vendorOrders: VendorSubOrder[]
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: "customer"
  createdAt: string
}

export interface SupportMessage {
  id: string
  sender: "user" | "agent" | "vendor" | "system"
  senderName: string
  text: string
  timestamp: string
  orderRef?: string
}

export interface SupportThread {
  id: string
  backendThreadId?: string
  title: string
  type: "platform" | "vendor"
  vendorId?: string
  vendorSlug?: string
  vendorName?: string
  productId?: string
  productName?: string
  productSlug?: string
  productImage?: string
  productPrice?: number
  orderRef?: string
  trackingCode?: string
  status: "online" | "away"
  messages: SupportMessage[]
  updatedAt: string
}

export interface MarketplaceCategory {
  id: string
  name: string
  slug: string
  image: string
  description: string
  featured?: boolean
}
