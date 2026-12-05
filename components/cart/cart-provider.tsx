"use client"

import type React from "react"
import { createContext, useEffect, useMemo, useState } from "react"
import type { CartItem, Order, VendorCartGroup } from "@/lib/types"

export type { CartItem }

interface CartContextType {
  items: CartItem[]
  itemsByVendor: VendorCartGroup[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateItemQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
  vendorCount: number
  promoCode: string | null
  discountAmount: number
  applyPromoCode: (code: string) => { success: boolean; message: string }
  removePromoCode: () => void
  orders: Order[]
  saveOrder: (order: Order) => void
  isHydrated: boolean
}

export const CartContext = createContext<CartContextType>({
  items: [],
  itemsByVendor: [],
  addItem: () => {},
  removeItem: () => {},
  updateItemQuantity: () => {},
  clearCart: () => {},
  cartTotal: 0,
  cartCount: 0,
  vendorCount: 0,
  promoCode: null,
  discountAmount: 0,
  applyPromoCode: () => ({ success: false, message: "" }),
  removePromoCode: () => {},
  orders: [],
  saveOrder: () => {},
  isHydrated: false,
})

const CART_STORAGE_KEY = "emart_mv_cart"
const ORDERS_STORAGE_KEY = "emart_mv_orders"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [promoCode, setPromoCode] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY)
      if (storedCart) {
        const parsed = JSON.parse(storedCart)
        if (Array.isArray(parsed)) setItems(parsed)
      }
      const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY)
      if (storedOrders) {
        const parsedOrders = JSON.parse(storedOrders)
        if (Array.isArray(parsedOrders)) setOrders(parsedOrders)
      }
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY)
    } finally {
      setMounted(true)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    }
  }, [items, mounted])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
    }
  }, [orders, mounted])

  const cartTotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items]
  )

  const cartCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items]
  )

  const itemsByVendor = useMemo<VendorCartGroup[]>(() => {
    const map = new Map<string, VendorCartGroup>()
    for (const item of items) {
      const key = item.vendorId || "v-marketplace"
      const existing = map.get(key)
      if (existing) {
        existing.items.push(item)
        existing.subtotal += item.price * item.quantity
      } else {
        map.set(key, {
          vendorId: key,
          vendorName: item.vendorName || "Verified Seller",
          vendorSlug: item.vendorSlug || "",
          items: [item],
          subtotal: item.price * item.quantity,
        })
      }
    }
    return Array.from(map.values())
  }, [items])

  const discountAmount = useMemo(() => {
    if (!promoCode) return 0
    if (promoCode === "WELCOME10") return Number((cartTotal * 0.1).toFixed(2))
    if (promoCode === "SAVE20" && cartTotal >= 150) return 20
    return 0
  }, [promoCode, cartTotal])

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i))
      }
      return [...prev, item]
    })
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const updateItemQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const clearCart = () => {
    setItems([])
    setPromoCode(null)
  }

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase()
    if (normalized === "WELCOME10") {
      setPromoCode("WELCOME10")
      return { success: true, message: "WELCOME10 applied — 10% off your order!" }
    }
    if (normalized === "SAVE20") {
      if (cartTotal < 150) {
        return { success: false, message: "SAVE20 requires a minimum subtotal of $150." }
      }
      setPromoCode("SAVE20")
      return { success: true, message: "SAVE20 applied — $20 off your order!" }
    }
    return { success: false, message: "Invalid promo code. Try WELCOME10 or SAVE20." }
  }

  const removePromoCode = () => setPromoCode(null)

  const saveOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev])
  }

  return (
    <CartContext.Provider
      value={{
        items,
        itemsByVendor,
        addItem,
        removeItem,
        updateItemQuantity,
        clearCart,
        cartTotal,
        cartCount,
        vendorCount: itemsByVendor.length,
        promoCode,
        discountAmount,
        applyPromoCode,
        removePromoCode,
        orders,
        saveOrder,
        isHydrated: mounted,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
