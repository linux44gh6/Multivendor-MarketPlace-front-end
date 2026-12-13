"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { X, Send, Store, Sparkles, CheckCheck, Package, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { cn, formatCurrency } from "@/lib/utils"

const QUICK_PRODUCT_QUESTIONS = [
  "Is this product in stock?",
  "How fast is delivery?",
  "What is the warranty & return policy?",
]

const QUICK_ORDER_QUESTIONS = [
  "When will my order be delivered?",
  "Can I update my delivery address?",
  "Please share courier update",
]

export function SellerChatPopup() {
  const {
    isSellerChatOpen,
    setIsSellerChatOpen,
    activeSellerThread,
    isSellerTyping,
    sendSellerMessage,
  } = useSupportChat()

  const [draft, setDraft] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [activeSellerThread?.messages, isSellerTyping, isSellerChatOpen])

  if (!isSellerChatOpen || !activeSellerThread) return null

  const quickTopics = activeSellerThread.orderRef
    ? QUICK_ORDER_QUESTIONS
    : QUICK_PRODUCT_QUESTIONS

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim() || isSellerTyping) return
    const text = draft
    setDraft("")
    await sendSellerMessage(text)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-950/45 backdrop-blur-[2px] p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="flex h-[560px] max-h-[88vh] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-2xl animate-in zoom-in-95 duration-150">
        {/* Seller Header */}
        <div className="bg-gradient-to-r from-[#0c291b] via-[#14432b] to-emerald-900 p-4 text-white">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                <Store className="h-5 w-5 text-emerald-300" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-emerald-950 bg-emerald-400" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold leading-tight truncate">
                  {activeSellerThread.vendorName || activeSellerThread.title}
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-emerald-200">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Direct Seller Chat • Verified Store
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSellerChatOpen(false)}
              className="h-8 w-8 shrink-0 rounded-lg text-white/80 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close seller chat</span>
            </Button>
          </div>
        </div>

        {/* Context Banner: Product Card OR Order Tracking Card */}
        {activeSellerThread.productName && (
          <div className="flex items-center gap-3 border-b border-emerald-100 bg-emerald-50/80 px-4 py-2.5">
            {activeSellerThread.productImage ? (
              <img
                src={activeSellerThread.productImage}
                alt={activeSellerThread.productName}
                className="h-11 w-11 rounded-xl object-cover border border-emerald-200 shrink-0 bg-white"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-emerald-200 text-emerald-700">
                <Package className="h-5 w-5" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Product Inquiry
              </div>
              <div className="text-xs font-bold text-slate-900 truncate">
                {activeSellerThread.productName}
              </div>
            </div>
            {typeof activeSellerThread.productPrice === "number" && (
              <span className="text-xs font-extrabold text-emerald-800 shrink-0">
                {formatCurrency(activeSellerThread.productPrice)}
              </span>
            )}
          </div>
        )}

        {activeSellerThread.orderRef && !activeSellerThread.productName && (
          <div className="flex items-center justify-between gap-3 border-b border-emerald-100 bg-emerald-50/80 px-4 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-emerald-200 text-emerald-700">
                <Truck className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Order Tracking Chat
                </div>
                <div className="text-xs font-mono font-bold text-slate-900 truncate">
                  Order {activeSellerThread.orderRef}
                </div>
              </div>
            </div>
            {activeSellerThread.trackingCode && (
              <span className="rounded-lg bg-white border border-emerald-200 px-2 py-1 text-[11px] font-mono font-semibold text-emerald-800 shrink-0">
                {activeSellerThread.trackingCode}
              </span>
            )}
          </div>
        )}

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50/70 p-4">
          {activeSellerThread.messages.map((msg) => {
            const isUser = msg.sender === "user"
            return (
              <div
                key={msg.id}
                className={cn("flex flex-col", isUser ? "items-end" : "items-start")}
              >
                <span className="mb-1 px-1 text-[10px] font-medium text-slate-500">
                  {msg.senderName}
                </span>
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm",
                    isUser
                      ? "rounded-br-sm bg-emerald-700 text-white"
                      : "rounded-bl-sm border border-slate-200/80 bg-white text-slate-800",
                  )}
                >
                  {msg.text}
                </div>
                <div className="mt-1 flex items-center gap-1 px-1 text-[10px] text-slate-400">
                  <span>
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  {isUser && <CheckCheck className="h-3 w-3 text-emerald-600" />}
                </div>
              </div>
            )
          })}

          {isSellerTyping && (
            <div className="flex items-start gap-2">
              <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Questions */}
        <div className="border-t bg-white px-3 pt-2.5 pb-1">
          <div className="mb-1.5 flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-slate-400">
            <Sparkles className="h-3 w-3 text-emerald-600" />
            Quick Questions
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quickTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                disabled={isSellerTyping}
                onClick={() => void sendSellerMessage(topic)}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-50"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t bg-white p-3">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message ${activeSellerThread.vendorName || "seller"}...`}
            className="h-10 rounded-xl border-slate-200 bg-slate-50 text-sm focus-visible:ring-emerald-600"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!draft.trim() || isSellerTyping}
            className="h-10 w-10 shrink-0 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800"
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send message to seller</span>
          </Button>
        </form>
      </div>
    </div>
  )
}
