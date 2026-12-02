"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { User } from "@/lib/types"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  updateProfile: (updates: Partial<Pick<User, "name" | "phone">>) => void
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
  requestPasswordReset: (email: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => {},
  register: async () => {},
  updateProfile: () => {},
  changePassword: async () => {},
  requestPasswordReset: async () => {},
  logout: () => {},
  isAuthenticated: false,
})

const STORAGE_KEY = "emart_customer_user"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setUser(JSON.parse(stored))
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = async (email: string, _password: string) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 450))
    const displayName = email.split("@")[0].replace(/[._-]/g, " ")
    const formattedName = displayName
      .split(" ")
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" ")

    const customer: User = {
      id: `cust-${Date.now()}`,
      name: formattedName || "Valued Customer",
      email,
      role: "customer",
      createdAt: new Date().toISOString(),
    }
    setUser(customer)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customer))
    setIsLoading(false)
  }

  const register = async (name: string, email: string, _password: string) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 450))
    const customer: User = {
      id: `cust-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role: "customer",
      createdAt: new Date().toISOString(),
    }
    setUser(customer)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customer))
    setIsLoading(false)
  }

  const updateProfile = (updates: Partial<Pick<User, "name" | "phone">>) => {
    setUser((prev) => {
      if (!prev) return prev
      const next = { ...prev, ...updates }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const changePassword = async (_currentPassword: string, _newPassword: string) => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "")
    if (apiBase) {
      const res = await fetch(`${apiBase}/auth/change-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user?.email, currentPassword: _currentPassword, newPassword: _newPassword }),
      })
      if (!res.ok) throw new Error("Failed to update password")
      return
    }
    await new Promise((r) => setTimeout(r, 500))
  }

  const requestPasswordReset = async (email: string) => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "")
    if (apiBase) {
      const res = await fetch(`${apiBase}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error("Failed to send password reset email")
      return
    }
    await new Promise((r) => setTimeout(r, 500))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        updateProfile,
        changePassword,
        requestPasswordReset,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
