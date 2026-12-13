"use client"

import type React from "react"
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { io, type Socket } from "socket.io-client"
import type { SupportMessage, SupportThread, Vendor } from "@/lib/types"
import { marketplaceApi } from "@/lib/api"
import { useAuth } from "@/components/auth/auth-provider"

export interface ChatProductContext {
  id: string
  name: string
  slug?: string
  image?: string
  price?: number
}

export interface ChatOrderContext {
  orderId: string
  trackingCode?: string
}

export type VendorChatContext =
  | string
  | ChatProductContext
  | { product?: ChatProductContext; order?: ChatOrderContext }

interface SupportChatContextType {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  platformThread: SupportThread
  isPlatformTyping: boolean
  unreadCount: number
  openPlatformSupport: (prefillMessage?: string) => void
  sendPlatformMessage: (text: string) => Promise<void>

  isSellerChatOpen: boolean
  setIsSellerChatOpen: (open: boolean) => void
  sellerThreads: SupportThread[]
  activeSellerThread: SupportThread | null
  isSellerTyping: boolean
  openVendorChat: (
    vendor: Pick<Vendor, "id" | "name" | "slug">,
    context?: VendorChatContext,
  ) => void
  sendSellerMessage: (text: string) => Promise<void>

  threads: SupportThread[]
  activeThreadId: string
  activeThread: SupportThread
  setActiveThreadId: (id: string) => void
  isTyping: boolean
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
      id: "welcome-platform",
      sender: "agent",
      senderName: "E-Mart Platform Support",
      text: "Hi! Welcome to E-Mart Platform Support (Admin Desk). How can we help you today?",
      timestamp: new Date().toISOString(),
    },
  ],
}

const SupportChatContext = createContext<SupportChatContextType>({
  isOpen: false,
  setIsOpen: () => {},
  platformThread: DEFAULT_PLATFORM_THREAD,
  isPlatformTyping: false,
  unreadCount: 0,
  openPlatformSupport: () => {},
  sendPlatformMessage: async () => {},
  isSellerChatOpen: false,
  setIsSellerChatOpen: () => {},
  sellerThreads: [],
  activeSellerThread: null,
  isSellerTyping: false,
  openVendorChat: () => {},
  sendSellerMessage: async () => {},
  threads: [DEFAULT_PLATFORM_THREAD],
  activeThreadId: DEFAULT_PLATFORM_THREAD.id,
  activeThread: DEFAULT_PLATFORM_THREAD,
  setActiveThreadId: () => {},
  isTyping: false,
  sendMessage: async () => {},
})

const PLATFORM_STORAGE_KEY = "emart_platform_support_thread"
const SELLER_STORAGE_KEY = "emart_seller_chat_threads"

function getWsUrl(): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1"
  try {
    const u = new URL(apiUrl)
    return `${u.origin}/support`
  } catch {
    return "http://localhost:5000/support"
  }
}

function mergeUniqueMessages(
  existing: SupportMessage[],
  incoming: SupportMessage[],
): SupportMessage[] {
  const map = new Map<string, SupportMessage>()
  for (const m of existing) {
    // Keep welcome messages & already persisted messages
    map.set(m.id, m)
  }
  for (const m of incoming) {
    if (!m || !m.id) continue
    // Remove matching optimistic temp message if server persisted the same user message
    if (m.sender === "user") {
      for (const [key, val] of map.entries()) {
        if (key.startsWith("temp-") && val.sender === "user") {
          const cleanServer = m.text.replace(/^\[(?:Product|Order):[^\]]+\]\s*/, "")
          if (val.text === m.text || val.text === cleanServer) {
            map.delete(key)
          }
        }
      }
    }
    map.set(m.id, {
      ...m,
      text:
        m.sender === "user"
          ? m.text.replace(/^\[(?:Product|Order):[^\]]+\]\s*/, "")
          : m.text,
    })
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  )
}

export function SupportChatProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()

  const [isOpen, setIsOpen] = useState(false)
  const [platformThread, setPlatformThread] = useState<SupportThread>(DEFAULT_PLATFORM_THREAD)
  const [isPlatformTyping, setIsPlatformTyping] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  const [isSellerChatOpen, setIsSellerChatOpen] = useState(false)
  const [sellerThreads, setSellerThreads] = useState<SupportThread[]>([])
  const [activeSellerThreadId, setActiveSellerThreadId] = useState<string | null>(null)
  const [isSellerTyping, setIsSellerTyping] = useState(false)
  const [mounted, setMounted] = useState(false)

  const socketRef = useRef<Socket | null>(null)
  const joinedRoomsRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    try {
      const savedPlatform = localStorage.getItem(PLATFORM_STORAGE_KEY)
      if (savedPlatform) {
        const parsed = JSON.parse(savedPlatform) as SupportThread
        if (parsed && parsed.id === "platform-support" && Array.isArray(parsed.messages)) {
          setPlatformThread(parsed)
        }
      }
      const savedSellers = localStorage.getItem(SELLER_STORAGE_KEY)
      if (savedSellers) {
        const parsed = JSON.parse(savedSellers)
        if (Array.isArray(parsed)) {
          setSellerThreads(parsed.filter((t: SupportThread) => t && t.type === "vendor"))
        }
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setMounted(true)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(platformThread))
    }
  }, [platformThread, mounted])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(SELLER_STORAGE_KEY, JSON.stringify(sellerThreads))
    }
  }, [sellerThreads, mounted])

  useEffect(() => {
    if (isOpen) setUnreadCount(0)
  }, [isOpen])

  const joinBackendRoom = useCallback((backendThreadId?: string) => {
    if (!backendThreadId || !socketRef.current) return
    if (joinedRoomsRef.current.has(backendThreadId)) return
    socketRef.current.emit("join_thread", { threadId: backendThreadId })
    joinedRoomsRef.current.add(backendThreadId)
  }, [])

  // Real-time WebSocket (Socket.IO) connection to /support
  useEffect(() => {
    if (!mounted) return
    const socket = io(getWsUrl(), {
      transports: ["websocket", "polling"],
      withCredentials: true,
    })
    socketRef.current = socket

    socket.on("connect", () => {
      joinedRoomsRef.current.clear()
      if (platformThread.backendThreadId) {
        joinBackendRoom(platformThread.backendThreadId)
      }
      for (const st of sellerThreads) {
        if (st.backendThreadId) joinBackendRoom(st.backendThreadId)
      }
    })

    socket.on(
      "new_message",
      (payload: { threadId?: string; message?: SupportMessage }) => {
        if (!payload?.threadId || !payload?.message) return
        const { threadId, message } = payload

        setPlatformThread((prev) => {
          if (prev.backendThreadId !== threadId) return prev
          const merged = mergeUniqueMessages(prev.messages, [message])
          return { ...prev, messages: merged, updatedAt: message.timestamp }
        })

        setSellerThreads((prev) =>
          prev.map((t) => {
            if (t.backendThreadId !== threadId) return t
            const merged = mergeUniqueMessages(t.messages, [message])
            return { ...t, messages: merged, updatedAt: message.timestamp }
          }),
        )
      },
    )

    return () => {
      socket.disconnect()
      socketRef.current = null
      joinedRoomsRef.current.clear()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted])

  // Join any newly created backendThreadId rooms
  useEffect(() => {
    if (platformThread.backendThreadId) {
      joinBackendRoom(platformThread.backendThreadId)
    }
    for (const st of sellerThreads) {
      if (st.backendThreadId) joinBackendRoom(st.backendThreadId)
    }
  }, [platformThread.backendThreadId, sellerThreads, joinBackendRoom])

  const activeSellerThread =
    (activeSellerThreadId
      ? sellerThreads.find((t) => t.id === activeSellerThreadId)
      : null) || null

  // Catch-up sync from PostgreSQL when opening a chat popup
  useEffect(() => {
    if (isOpen && platformThread.backendThreadId) {
      void marketplaceApi.fetchSupportThread(platformThread.backendThreadId).then((remote) => {
        if (remote?.messages) {
          setPlatformThread((prev) => ({
            ...prev,
            messages: mergeUniqueMessages(prev.messages, remote.messages),
          }))
        }
      })
    }
  }, [isOpen, platformThread.backendThreadId])

  useEffect(() => {
    if (isSellerChatOpen && activeSellerThread?.backendThreadId) {
      const targetLocalId = activeSellerThread.id
      void marketplaceApi
        .fetchSupportThread(activeSellerThread.backendThreadId)
        .then((remote) => {
          if (remote?.messages) {
            setSellerThreads((prev) =>
              prev.map((t) =>
                t.id === targetLocalId
                  ? { ...t, messages: mergeUniqueMessages(t.messages, remote.messages) }
                  : t,
              ),
            )
          }
        })
    }
  }, [isSellerChatOpen, activeSellerThread?.id, activeSellerThread?.backendThreadId])

  const sendPlatformMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const tempId = `temp-${Date.now()}`
    const optimisticMsg: SupportMessage = {
      id: tempId,
      sender: "user",
      senderName: user?.name || "You",
      text: trimmed,
      timestamp: new Date().toISOString(),
    }

    setPlatformThread((prev) => ({
      ...prev,
      messages: [...prev.messages, optimisticMsg],
      updatedAt: optimisticMsg.timestamp,
    }))

    setIsPlatformTyping(true)
    try {
      const res = await marketplaceApi.sendSupportMessage({
        threadId: platformThread.backendThreadId,
        message: trimmed,
        type: "platform",
        customerId: user?.id || "guest",
        customerName: user?.name || "Guest Shopper",
      })
      joinBackendRoom(res.threadId)
      // Replace optimistic message with persisted message (NO duplicate!)
      setPlatformThread((prev) => ({
        ...prev,
        backendThreadId: res.threadId,
        messages: mergeUniqueMessages(
          prev.messages.filter((m) => m.id !== tempId),
          [res.message],
        ),
        updatedAt: res.message.timestamp,
      }))
    } finally {
      setIsPlatformTyping(false)
    }
  }

  const sendSellerMessage = async (text: string, overrideThread?: SupportThread) => {
    const trimmed = text.trim()
    const target = overrideThread || activeSellerThread
    if (!trimmed || !target) return

    const tempId = `temp-${Date.now()}`
    const optimisticMsg: SupportMessage = {
      id: tempId,
      sender: "user",
      senderName: user?.name || "You",
      text: trimmed,
      timestamp: new Date().toISOString(),
    }

    setSellerThreads((prev) =>
      prev.map((t) =>
        t.id === target.id
          ? { ...t, messages: [...t.messages, optimisticMsg], updatedAt: optimisticMsg.timestamp }
          : t,
      ),
    )

    setIsSellerTyping(true)
    try {
      const prefix =
        !target.backendThreadId && target.productName
          ? `[Product: ${target.productName}] `
          : !target.backendThreadId && target.orderRef
            ? `[Order: ${target.orderRef}] `
            : ""

      const res = await marketplaceApi.sendSupportMessage({
        threadId: target.backendThreadId,
        message: `${prefix}${trimmed}`,
        type: "vendor",
        vendorId: target.vendorId,
        vendorName: target.vendorName,
        orderId: target.orderRef,
        customerId: user?.id || "guest",
        customerName: user?.name || "Guest Shopper",
      })

      joinBackendRoom(res.threadId)

      // Replace optimistic message with persisted message & save backendThreadId (NO duplicate!)
      setSellerThreads((prev) =>
        prev.map((t) =>
          t.id === target.id
            ? {
                ...t,
                backendThreadId: res.threadId,
                messages: mergeUniqueMessages(
                  t.messages.filter((m) => m.id !== tempId),
                  [res.message],
                ),
                updatedAt: res.message.timestamp,
              }
            : t,
        ),
      )
    } finally {
      setIsSellerTyping(false)
    }
  }

  const openPlatformSupport = (prefillMessage?: string) => {
    setIsSellerChatOpen(false)
    setIsOpen(true)
    if (prefillMessage) {
      void sendPlatformMessage(prefillMessage)
    }
  }

  const openVendorChat = (
    vendor: Pick<Vendor, "id" | "name" | "slug">,
    context?: VendorChatContext,
  ) => {
    let productCtx: ChatProductContext | undefined
    let orderCtx: ChatOrderContext | undefined

    if (typeof context === "string") {
      productCtx = {
        id: context.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: context,
      }
    } else if (context && "product" in context) {
      productCtx = context.product
      orderCtx = context.order
    } else if (context && "order" in context) {
      orderCtx = context.order
    } else if (context && "id" in context && "name" in context) {
      productCtx = context
    }

    const threadId = productCtx
      ? `vendor-${vendor.id}-product-${productCtx.id}`
      : orderCtx
        ? `vendor-${vendor.id}-order-${orderCtx.orderId}`
        : `vendor-${vendor.id}`

    const existing = sellerThreads.find((t) => t.id === threadId)
    if (!existing) {
      const welcomeText = productCtx
        ? `Hello! You are chatting directly with ${vendor.name} about "${productCtx.name}". Ask us anything about stock, sizing, delivery, or warranty!`
        : orderCtx
          ? `Hello! You are chatting directly with ${vendor.name} regarding Order ${orderCtx.orderId}${orderCtx.trackingCode ? ` (Tracking: ${orderCtx.trackingCode})` : ""}. How can we help?`
          : `Welcome to ${vendor.name}! Ask our store team anything about our products or your order.`

      const newThread: SupportThread = {
        id: threadId,
        title: vendor.name,
        type: "vendor",
        vendorId: vendor.id,
        vendorSlug: vendor.slug,
        vendorName: vendor.name,
        productId: productCtx?.id,
        productName: productCtx?.name,
        productSlug: productCtx?.slug,
        productImage: productCtx?.image,
        productPrice: productCtx?.price,
        orderRef: orderCtx?.orderId,
        trackingCode: orderCtx?.trackingCode,
        status: "online",
        updatedAt: new Date().toISOString(),
        messages: [
          {
            id: `v-welcome-${Date.now()}`,
            sender: "vendor",
            senderName: vendor.name,
            text: welcomeText,
            timestamp: new Date().toISOString(),
          },
        ],
      }
      setSellerThreads((prev) => [newThread, ...prev])
    }

    setIsOpen(false)
    setActiveSellerThreadId(threadId)
    setIsSellerChatOpen(true)
  }

  return (
    <SupportChatContext.Provider
      value={{
        isOpen,
        setIsOpen,
        platformThread,
        isPlatformTyping,
        unreadCount,
        openPlatformSupport,
        sendPlatformMessage,
        isSellerChatOpen,
        setIsSellerChatOpen,
        sellerThreads,
        activeSellerThread,
        isSellerTyping,
        openVendorChat,
        sendSellerMessage: (text: string) => sendSellerMessage(text),
        threads: [platformThread, ...sellerThreads],
        activeThreadId: activeSellerThread?.id || platformThread.id,
        activeThread: platformThread,
        setActiveThreadId: (id: string) => {
          if (id === "platform-support") {
            setIsSellerChatOpen(false)
            setIsOpen(true)
          } else {
            setIsOpen(false)
            setActiveSellerThreadId(id)
            setIsSellerChatOpen(true)
          }
        },
        isTyping: isPlatformTyping,
        sendMessage: sendPlatformMessage,
      }}
    >
      {children}
    </SupportChatContext.Provider>
  )
}

export function useSupportChat() {
  return useContext(SupportChatContext)
}
