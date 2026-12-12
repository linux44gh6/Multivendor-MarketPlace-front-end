"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"

export function NewsletterSignup() {
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setEmail("")
      toast({
        title: "Welcome to E-Mart Insider!",
        description: "Use code WELCOME10 at checkout for 10% off your first order.",
      })
    }, 500)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#070d1f] via-[#0f1d45] to-indigo-950 p-8 sm:p-12 text-white shadow-xl border border-slate-800">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          E-Mart Insider • Unlock 10% Off Your First Order
        </div>
        <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
          Early Access to Global Flash Drops &amp; Verified Deals
        </h3>
        <p className="mt-2.5 text-sm sm:text-base text-slate-300">
          Join 250,000+ global shoppers receiving daily lightning deals, flagship launches, and exclusive coupons.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-11 rounded-xl border-slate-700 bg-white pl-10 text-slate-900 placeholder:text-slate-400"
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 rounded-xl bg-amber-400 px-6 font-extrabold text-slate-950 hover:bg-amber-300"
          >
            {isSubmitting ? "Joining..." : "Get 10% Off"}
          </Button>
        </form>
        <p className="mt-3 text-xs text-slate-400">No spam ever. Unsubscribe in one click.</p>
      </div>
    </div>
  )
}
