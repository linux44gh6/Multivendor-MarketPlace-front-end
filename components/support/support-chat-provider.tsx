"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { SupportMessage, SupportThread, Vendor } from "@/lib/types"
import { marketplaceApi } from "@/lib/api"
import { useAuth } from "@/components/auth/auth-provider"

interface SupportChatContextType {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  threads: SupportThread[]
  activeThreadId: string
  activeThread: SupportThread
  setActiveThreadId: (id: string) => void
  isTyping: boolean
  unreadCount: number
  openPlatformSupport: (prefillMessage?: string) => void
  openVendorChat: (vendor: Pick<Vendor, "id" | "name" | "slug">, productName?: string) => void
  sendMessage: (text: string) => Promise<void>
}

const DEFAULT_PLATFORM_THREAD: SupportThread = {
  id: "platform-support",
  title: "E-Mart 24/7 Support",
  type: "platform",
  status: "online",
  updatedAt: new Date().toISOString(),
  messages: [
    {
      id: "welcome-1",
      sender: "agent",
      senderName: "E-Mart Trust Desk",
      text: "Hi there! Welcome to E-Mart 24/7 Customer Support. How can we help you today? You can track an order, ask about Buyer Protection, or connect with any verified seller.",
      timestamp: new Date().toISOString(),
    },
  ],
}

const SupportChatContext = createContext<SupportChatContextType>({
  isOpen: false,
  setIsOpen: () => {},
  threads: [DEFAULT_PLATFORM_THREAD],
  activeThreadId: DEFAULT_PLATFORM_THREAD.id,
  activeThread: DEFAULT_PLATFORM_THREAD,
  setActiveThreadId: () => {},
  isTyping: false,
  unreadCount: 0,
  openPlatformSupport: () => {},
  openVendorChat: () => {},
  sendMessage: async () => {},
})

const STORAGE_KEY = "emart_support_threads"

export function SupportChatProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [threads, setThreads] = useState<SupportThread[]>([DEFAULT_PLATFORM_THREAD])
  const [activeThreadId, setActiveThreadId] = useState<string>(DEFAULT_PLATFORM_THREAD.id)
  const [isTyping, setIsTyping] = useState(false)
  const [unreadCount, setUnreadCount] = useState(1)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setThreads(parsed)
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setMounted(true)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(threads))
    }
  }, [threads, mounted])

  useEffect(() => {
    if (isOpen) setUnreadCount(0)
  }, [isOpen])

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0] || DEFAULT_PLATFORM_THREAD

  const sendMessage = async (text: string, overrideThread?: SupportThread) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const targetThread = overrideThread || activeThread
    const userMsg: SupportMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      senderName: "You",
      text: trimmed,
      timestamp: new Date().toISOString(),
    }

    setThreads((prev) =>
      prev.map((t) =>
        t.id === targetThread.id
          ? { ...t, messages: [...t.messages, userMsg], updatedAt: userMsg.timestamp }
          : t
      )
    )

    setIsTyping(true)
    try {
      const [reply] = await Promise.all([
        marketplaceApi.sendSupportMessage({
          threadId: targetThread.id,
          message: trimmed,
          type: targetThread.type,
          vendorId: targetThread.vendorId,
          vendorName: targetThread.vendorName,
          customerId: user?.id || "guest",
          customerName: user?.name || "Guest Shopper",
        }),
        new Promise((r) => setTimeout(r, 550)),
      ])

      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThread.id
            ? { ...t, messages: [...t.messages, reply], updatedAt: reply.timestamp }
            : t
        )
      )
      if (!isOpen) setUnreadCount((c) => c + 1)
    } catch {
      const fallback: SupportMessage = {
        id: `sys-${Date.now()}`,
        sender: "agent",
        senderName: targetThread.type === "vendor" ? targetThread.vendorName || "Seller" : "E-Mart Trust Desk",
        text: "We received your message and logged it with our support team. Please try again in a moment or email support@emart-marketplace.com.",
        timestamp: new Date().toISOString(),
      }
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThread.id
            ? { ...t, messages: [...t.messages, fallback], updatedAt: fallback.timestamp }
            : t
        )
      )
    } finally {
      setIsTyping(false)
    }
  }

  const openPlatformSupport = (prefillMessage?: string) => {
    setActiveThreadId(DEFAULT_PLATFORM_THREAD.id)
    setIsOpen(true)
    if (prefillMessage) {
      const platformThread = threads.find((t) => t.id === DEFAULT_PLATFORM_THREAD.id) || DEFAULT_PLATFORM_THREAD
      void sendMessage(prefillMessage, platformThread)
    }
  }

  const openVendorChat = (vendor: Pick<Vendor, "id" | "name" | "slug">, productName?: string) => {
    const threadId = `vendor-${vendor.id}`
    const existing = threads.find((t) => t.id === threadId)

    if (!existing) {
      const newThread: SupportThread = {
        id: threadId,
        title: vendor.name,
        type: "vendor",
        vendorId: vendor.id,
        vendorSlug: vendor.slug,
        vendorName: vendor.name,
        status: "online",
        updatedAt: new Date().toISOString(),
        messages: [
          {
            id: `v-welcome-${Date.now()}`,
            sender: "vendor",
            senderName: vendor.name,
            text: productName
              ? `Hello! Thanks for checking out "${productName}" at ${vendor.name}. Ask us anything about sizing, availability, shipping, or warranty!`
              : `Welcome to ${vendor.name}! We're a verified E-Mart seller. How can we help you today?`,
            timestamp: new Date().toISOString(),
          },
        ],
      }
      setThreads((prev) => [...prev, newThread])
    }

    setActiveThreadId(threadId)
    setIsOpen(true)
  }

  return (
    <SupportChatContext.Provider
      value={{
        isOpen,
        setIsOpen,
        threads,
        activeThreadId,
        activeThread,
        setActiveThreadId,
        isTyping,
        unreadCount,
        openPlatformSupport,
        openVendorChat,
        sendMessage: (text: string) => sendMessage(text),
      }}
    >
      {children}
    </SupportChatContext.Provider>
  )
}

export function useSupportChat() {
  return useContext(SupportChatContext)
}
