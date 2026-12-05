"use client"

import type React from "react"
import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"

export type NotificationType = "security" | "order" | "promo" | "chat"

export interface UserNotification {
  id: string
  type: NotificationType
  title: string
  message: string
  timestamp: string
  read: boolean
  href?: string
}

interface NotificationContextType {
  notifications: UserNotification[]
  unreadCount: number
  addNotification: (item: Omit<UserNotification, "id" | "timestamp" | "read">) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  clearNotifications: () => void
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  unreadCount: 0,
  addNotification: () => {},
  markAsRead: () => {},
  markAllAsRead: () => {},
  clearNotifications: () => {},
})

const STORAGE_PREFIX = "emart_notifications_"

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth()
  const [notifications, setNotifications] = useState<UserNotification[]>([])
  const [loadedForUser, setLoadedForUser] = useState<string | null>(null)

  useEffect(() => {
    if (!isAuthenticated || !user) {
      setNotifications([])
      setLoadedForUser(null)
      return
    }

    const key = `${STORAGE_PREFIX}${user.email}`
    try {
      const stored = localStorage.getItem(key)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setNotifications(parsed)
          setLoadedForUser(user.email)
          return
        }
      }
    } catch {
      localStorage.removeItem(key)
    }

    // Seed initial helpful notifications for newly signed-in user
    const now = new Date().toISOString()
    const starter: UserNotification[] = [
      {
        id: `notif-login-${Date.now()}`,
        type: "security",
        title: "Signed in securely",
        message: `Welcome back, ${user.name}! Your account is protected by E-Mart Buyer Protection.`,
        timestamp: now,
        read: false,
        href: "/activity",
      },
      {
        id: `notif-promo-${Date.now() + 1}`,
        type: "promo",
        title: "Member Reward Unlocked",
        message: "Use promo code WELCOME10 at checkout for 10% off across all verified stores.",
        timestamp: now,
        read: false,
        href: "/flash-sale",
      },
    ]
    setNotifications(starter)
    localStorage.setItem(key, JSON.stringify(starter))
    setLoadedForUser(user.email)
  }, [isAuthenticated, user])

  useEffect(() => {
    if (isAuthenticated && user && loadedForUser === user.email) {
      localStorage.setItem(`${STORAGE_PREFIX}${user.email}`, JSON.stringify(notifications))
    }
  }, [notifications, isAuthenticated, user, loadedForUser])

  const addNotification = useCallback(
    (item: Omit<UserNotification, "id" | "timestamp" | "read">) => {
      const next: UserNotification = {
        ...item,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toISOString(),
        read: false,
      }
      setNotifications((prev) => [next, ...prev].slice(0, 30))
    },
    []
  )

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const clearNotifications = useCallback(() => {
    setNotifications([])
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  return useContext(NotificationContext)
}
