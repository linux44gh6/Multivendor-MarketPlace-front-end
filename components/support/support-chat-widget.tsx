"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import {
  MessageCircle,
  X,
  Send,
  ShieldCheck,
  Store,
  Headphones,
  Sparkles,
  CheckCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { cn } from "@/lib/utils"

const QUICK_TOPICS_PLATFORM = [
  "Track my order",
  "Returns & Buyer Protection",
  "Available promo codes",
  "Talk to a human agent",
]

const QUICK_TOPICS_VENDOR = [
  "Is this item in stock?",
  "What is the warranty & return policy?",
  "Do you offer bulk discounts?",
]

export function SupportChatWidget() {
  const {
    isOpen,
    setIsOpen,
    threads,
    activeThread,
    setActiveThreadId,
    isTyping,
    unreadCount,
    sendMessage,
  } = useSupportChat()

  const [draft, setDraft] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [activeThread.messages, isTyping, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim() || isTyping) return
    const text = draft
    setDraft("")
    await sendMessage(text)
  }

  const quickTopics = activeThread.type === "vendor" ? QUICK_TOPICS_VENDOR : QUICK_TOPICS_PLATFORM

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 flex h-[540px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#070d1f] via-[#0f1d45] to-indigo-950 p-4 text-white">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                  {activeThread.type === "vendor" ? (
                    <Store className="h-5 w-5 text-emerald-300" />
                  ) : (
                    <Headphones className="h-5 w-5 text-emerald-300" />
                  )}
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-slate-900 bg-emerald-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold leading-tight">{activeThread.title}</h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-emerald-200">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online • Replies in under 2 min
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Close support chat</span>
              </Button>
            </div>

            {/* Thread Switcher (Platform + Vendor Chats) */}
            {threads.length > 1 && (
              <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
                {threads.map((thread) => (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => setActiveThreadId(thread.id)}
                    className={cn(
                      "flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                      thread.id === activeThread.id
                        ? "bg-white text-slate-900 shadow-sm"
                        : "bg-white/10 text-white/80 hover:bg-white/20"
                    )}
                  >
                    {thread.type === "vendor" ? (
                      <Store className="h-3 w-3" />
                    ) : (
                      <Headphones className="h-3 w-3" />
                    )}
                    {thread.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Trust Banner */}
          <div className="flex items-center justify-between border-b bg-emerald-50/70 px-4 py-2 text-[11px] text-emerald-800">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              E-Mart Buyer Protection Active
            </span>
            <Badge variant="outline" className="border-emerald-200 bg-white text-[10px] text-emerald-700">
              24/7 Live Desk
            </Badge>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50/70 p-4">
            {activeThread.messages.map((msg) => {
              const isUser = msg.sender === "user"
              return (
                <div key={msg.id} className={cn("flex flex-col", isUser ? "items-end" : "items-start")}>
                  <span className="mb-1 px-1 text-[10px] font-medium text-slate-500">{msg.senderName}</span>
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm",
                      isUser
                        ? "rounded-br-sm bg-emerald-600 text-white"
                        : "rounded-bl-sm border border-slate-200/80 bg-white text-slate-800"
                    )}
                  >
                    {msg.text}
                  </div>
                  <div className="mt-1 flex items-center gap-1 px-1 text-[10px] text-slate-400">
                    <span>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                    {isUser && <CheckCheck className="h-3 w-3 text-emerald-600" />}
                  </div>
                </div>
              )
            })}

            {isTyping && (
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

          {/* Quick Replies */}
          <div className="border-t bg-white px-3 pt-2.5 pb-1">
            <div className="mb-1.5 flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-slate-400">
              <Sparkles className="h-3 w-3 text-emerald-500" />
              Quick Help
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  disabled={isTyping}
                  onClick={() => void sendMessage(topic)}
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
              placeholder={
                activeThread.type === "vendor"
                  ? `Message ${activeThread.vendorName}...`
                  : "Type your message or Order ID..."
              }
              className="h-10 rounded-xl border-slate-200 bg-slate-50 text-sm focus-visible:ring-emerald-500"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!draft.trim() || isTyping}
              className="h-10 w-10 shrink-0 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open customer support chat"
        className="group relative flex items-center gap-2.5 rounded-full bg-[#0b132b] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-950/35 ring-1 ring-white/15 transition-all hover:scale-[1.03] hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">{isOpen ? "Close Chat" : "24/7 Support"}</span>
        {!isOpen && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[11px] font-bold text-white ring-2 ring-white">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  )
}
