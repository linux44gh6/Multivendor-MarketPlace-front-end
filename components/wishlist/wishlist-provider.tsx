"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

interface WishlistContextType {
  wishlistIds: string[]
  toggleWishlist: (productId: string) => boolean
  isWishlisted: (productId: string) => boolean
  clearWishlist: () => void
  wishlistCount: number
}

const WishlistContext = createContext<WishlistContextType>({
  wishlistIds: [],
  toggleWishlist: () => false,
  isWishlisted: () => false,
  clearWishlist: () => {},
  wishlistCount: 0,
})

const STORAGE_KEY = "emart_wishlist"

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) setWishlistIds(parsed)
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setMounted(true)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds))
    }
  }, [wishlistIds, mounted])

  const toggleWishlist = (productId: string) => {
    let added = false
    setWishlistIds((prev) => {
      if (prev.includes(productId)) {
        added = false
        return prev.filter((id) => id !== productId)
      }
      added = true
      return [...prev, productId]
    })
    return added
  }

  const isWishlisted = (productId: string) => wishlistIds.includes(productId)

  const clearWishlist = () => setWishlistIds([])

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        clearWishlist,
        wishlistCount: wishlistIds.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}
