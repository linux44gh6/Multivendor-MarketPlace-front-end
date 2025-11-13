"use client"

import type React from "react"

import { useState } from "react"
import { Mail } from "lucide-react"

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

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setEmail("")

      toast({
        title: "Signup successful!",
        description: "You'll receive our news and exclusive offers.",
      })
    }, 1000)
  }

  return (
    <div className="rounded-lg bg-primary p-8 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <Mail className="mx-auto h-10 w-10 mb-4" />
        <h3 className="text-2xl font-bold mb-2">Subscribe to our newsletter</h3>
        <p className="mb-6">Get exclusive offers, news and tips delivered straight to your email.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Your best email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-white text-zinc-800"
          />
          <Button
            type="submit"
            variant="secondary"
            disabled={isSubmitting}
            className="bg-white text-primary hover:bg-zinc-100"
          >
            {isSubmitting ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>
      </div>
    </div>
  )
}
