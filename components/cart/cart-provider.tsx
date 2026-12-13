"use client"

import type React from "react"
import { createContext, useCallback, useEffect, useMemo, useState } from "react"
import { marketplaceApi } from "@/lib/api"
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
  promoTitle: string | null
  discountAmount: number
  applyPromoCode: (
    code: string,
    overrideItems?: CartItem[],
  ) => Promise<{ success: boolean; message: string; discountAmount?: number }>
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
  promoTitle: null,
  discountAmount: 0,
  applyPromoCode: async () => ({ success: false, message: "" }),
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
  const [promoTitle, setPromoTitle] = useState<string | null>(null)
  const [discountAmount, setDiscountAmount] = useState<number>(0)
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
    [items],
  )

  const cartCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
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

  const validateAgainstBackend = useCallback(
    async (code: string, targetItems: CartItem[]) => {
      const normalized = code.trim().toUpperCase()
      const subtotal = targetItems.reduce((s, i) => s + i.price * i.quantity, 0)
      const res = await marketplaceApi.validateCoupon({
        code: normalized,
        subtotal,
        items: targetItems.map((i) => ({
          productId: i.productId,
          vendorId: i.vendorId,
          subtotal: Number((i.price * i.quantity).toFixed(2)),
        })),
      })
      return res
    },
    [],
  )

  // Re-validate applied coupon whenever cart items/quantities change
  useEffect(() => {
    if (!promoCode) return
    if (items.length === 0) {
      setPromoCode(null)
      setPromoTitle(null)
      setDiscountAmount(0)
      return
    }
    validateAgainstBackend(promoCode, items)
      .then((res) => {
        setDiscountAmount(res.discountAmount)
        setPromoTitle(res.promotion.title)
      })
      .catch(() => {
        setPromoCode(null)
        setPromoTitle(null)
        setDiscountAmount(0)
      })
  }, [items, promoCode, validateAgainstBackend])

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i,
        )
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
    setPromoTitle(null)
    setDiscountAmount(0)
  }

  const applyPromoCode = async (code: string, overrideItems?: CartItem[]) => {
    const targetItems = overrideItems && overrideItems.length > 0 ? overrideItems : items
    const normalized = code.trim().toUpperCase()
    if (!normalized) {
      return { success: false, message: "Please enter a coupon code." }
    }
    if (targetItems.length === 0) {
      return { success: false, message: "Add products to your cart before applying a coupon." }
    }

    try {
      const res = await validateAgainstBackend(normalized, targetItems)
      setPromoCode(res.promotion.code || normalized)
      setPromoTitle(res.promotion.title)
      setDiscountAmount(res.discountAmount)

      const discountLabel =
        res.promotion.discountType === "percentage"
          ? `${res.promotion.discountValue}% off`
          : `$${res.promotion.discountValue} off`
      const scopeLabel = res.promotion.vendorName
        ? ` on ${res.promotion.vendorName} items`
        : ""
      return {
        success: true,
        discountAmount: res.discountAmount,
        message: `${normalized} applied — ${discountLabel}${scopeLabel} (-$${res.discountAmount.toFixed(2)})!`,
      }
    } catch (err) {
      return {
        success: false,
        message: err instanceof Error ? err.message : "Invalid or inapplicable coupon code.",
      }
    }
  }

  const removePromoCode = () => {
    setPromoCode(null)
    setPromoTitle(null)
    setDiscountAmount(0)
  }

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
        promoTitle,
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
