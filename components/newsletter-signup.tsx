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
        title: "You're subscribed!",
        description: "Use code WELCOME10 at checkout for 10% off your first order.",
      })
    }, 500)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-8 sm:p-12 text-white shadow-xl">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          Get 10% Off Your First Order
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Exclusive Deals From Verified Sellers
        </h3>
        <p className="mt-2.5 text-sm sm:text-base text-slate-300">
          Join 50,000+ shoppers receiving weekly flash sales, new vendor launches, and member-only promo codes.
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
            className="h-11 rounded-xl bg-emerald-500 px-6 font-semibold text-slate-950 hover:bg-emerald-400"
          >
            {isSubmitting ? "Joining..." : "Get 10% Off"}
          </Button>
        </form>
        <p className="mt-3 text-xs text-slate-400">No spam ever. Unsubscribe in one click.</p>
      </div>
    </div>
  )
}
