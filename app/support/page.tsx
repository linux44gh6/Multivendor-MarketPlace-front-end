"use client"

import { useEffect, useState } from "react"
import { Headphones, ShieldCheck, Truck, RotateCcw, Store, MessageCircle, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useSupportChat } from "@/components/support/support-chat-provider"
import { marketplaceApi } from "@/lib/api"
import type { Vendor } from "@/lib/types"

const FAQS = [
  {
    q: "How does multi-vendor shipping work?",
    a: "When you purchase items from multiple verified stores in a single checkout, your order is automatically split into vendor shipments so each seller dispatches immediately. You receive individual tracking numbers for each shipment on your My Orders page.",
  },
  {
    q: "What does E-Mart 100% Buyer Protection cover?",
    a: "Every order is protected for 30 days from delivery. If an item arrives damaged, counterfeit, or significantly different from its description, we issue a full refund or free replacement.",
  },
  {
    q: "How can I message a specific vendor directly?",
    a: "Click 'Chat with Seller' on any product page or verified store page. Our Support Chat opens a dedicated thread directly with that vendor while keeping E-Mart Trust Desk available anytime.",
  },
  {
    q: "Which promo codes are currently active?",
    a: "Use WELCOME10 for 10% off your order, or SAVE20 for $20 off orders over $150. Paying with Instant Pay also unlocks an additional 5% discount at checkout.",
  },
]

export default function SupportPage() {
  const { openPlatformSupport, openVendorChat } = useSupportChat()
  const [vendors, setVendors] = useState<Vendor[]>([])
  useEffect(() => {
    marketplaceApi.fetchVendors().then(setVendors).catch(() => {})
  }, [])

  return (
    <div className="container py-10 space-y-10">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-8 sm:p-12 text-white">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <Headphones className="h-4 w-4" />
            24/7 Live Customer Care & Trust Desk
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">How Can We Help You Today?</h1>
          <p className="text-sm sm:text-base text-slate-300">
            Get instant answers, track multi-vendor shipments, request a protected return, or chat live with our
            support specialists and verified sellers.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              size="lg"
              onClick={() => openPlatformSupport()}
              className="bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-semibold gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              Start Live Support Chat
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => openPlatformSupport("I want to track my order.")}
              className="border-slate-700 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              Track an Order
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Support Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: Truck,
            title: "Order & Delivery Help",
            desc: "Check shipment tracking or update delivery notes.",
            prompt: "I need help with shipping and delivery.",
          },
          {
            icon: RotateCcw,
            title: "Returns & Refunds",
            desc: "30-day easy returns across all verified stores.",
            prompt: "I would like to request a return or refund.",
          },
          {
            icon: ShieldCheck,
            title: "Buyer Protection Claim",
            desc: "Dedicated resolution desk for peace of mind.",
            prompt: "I want to talk to a human agent about Buyer Protection.",
          },
        ].map((card) => (
          <button
            key={card.title}
            type="button"
            onClick={() => openPlatformSupport(card.prompt)}
            className="text-left rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <card.icon className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900">{card.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{card.desc}</p>
            <span className="mt-3 inline-block text-xs font-semibold text-emerald-600">Open in Live Chat →</span>
          </button>
        ))}
      </div>

      {/* Direct Vendor Support Directory */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Store className="h-5 w-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">Message a Verified Vendor Directly</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {vendors.map((v) => (
            <div
              key={v.id}
              className="flex items-center justify-between rounded-xl border border-slate-200/80 p-3.5 bg-slate-50/50"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{v.name}</p>
                <p className="text-xs text-slate-500">Replies {v.responseTime.toLowerCase()}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => openVendorChat(v)}
                className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
              >
                Chat
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs & Direct Contact */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`}>
                <AccordionTrigger className="text-left font-semibold text-slate-900">{item.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4 h-fit">
          <h2 className="text-lg font-bold text-slate-900">Direct Contact</h2>
          <p className="text-sm text-slate-500">
            Prefer email or phone? Our Trust & Safety team is available 7 days a week.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2.5 text-slate-700">
              <Mail className="h-4 w-4 text-emerald-600" />
              <span>support@emart-marketplace.com</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <Phone className="h-4 w-4 text-emerald-600" />
              <span>+1 (800) 555-0199</span>
            </div>
          </div>
          <Button
            onClick={() => openPlatformSupport("I would like to talk to a human agent.")}
            className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
          >
            Connect to Live Agent
          </Button>
        </div>
      </div>
    </div>
  )
}
