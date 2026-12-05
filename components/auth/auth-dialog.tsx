"use client"

import type React from "react"
import { useState } from "react"
import { ShieldCheck, Lock, ArrowLeft, CheckCircle2, KeyRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/components/auth/auth-provider"
import { useNotifications } from "@/components/notifications/notification-provider"
import { useToast } from "@/components/ui/use-toast"

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AuthDialog({ open, onOpenChange }: AuthDialogProps) {
  const { login, register, requestPasswordReset } = useAuth()
  const { addNotification } = useNotifications()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [mode, setMode] = useState<"auth" | "forgot">("auth")
  const [resetSent, setResetSent] = useState(false)

  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [resetEmail, setResetEmail] = useState("")

  const [regName, setRegName] = useState("")
  const [regEmail, setRegEmail] = useState("")
  const [regPassword, setRegPassword] = useState("")
  const [regConfirm, setRegConfirm] = useState("")

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setMode("auth")
      setResetSent(false)
    }
    onOpenChange(nextOpen)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await login(loginEmail, loginPassword)
      addNotification({
        type: "security",
        title: "New sign-in detected",
        message: `You signed in as ${loginEmail}. Visit Activity Center to review your account.`,
        href: "/activity",
      })
      toast({
        title: "Welcome back!",
        description: "You are now signed in. Check your notifications bell for updates.",
      })
      handleOpenChange(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (regPassword !== regConfirm) {
      toast({
        title: "Passwords do not match",
        description: "Please make sure both password fields match.",
        variant: "destructive",
      })
      return
    }
    setIsSubmitting(true)
    try {
      await register(regName, regEmail, regPassword)
      toast({
        title: "Account created!",
        description: "Welcome to E-Mart. Enjoy protected multi-vendor shopping.",
      })
      handleOpenChange(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await requestPasswordReset(resetEmail)
      setResetSent(true)
      toast({
        title: "Reset link sent",
        description: `Check ${resetEmail} for password reset instructions.`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="w-full max-w-md rounded-2xl">
        {mode === "forgot" ? (
          <div className="space-y-4">
            <DialogHeader className="space-y-2">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                {resetSent ? <CheckCircle2 className="h-6 w-6 text-emerald-600" /> : <KeyRound className="h-5 w-5" />}
              </div>
              <DialogTitle className="text-center text-xl font-bold">
                {resetSent ? "Check Your Email" : "Reset Your Password"}
              </DialogTitle>
              <DialogDescription className="text-center">
                {resetSent
                  ? `We sent a secure password reset link to ${resetEmail}.`
                  : "Enter the email linked to your E-Mart account and we'll send a reset link."}
              </DialogDescription>
            </DialogHeader>

            {!resetSent ? (
              <form onSubmit={handleForgotSubmit} className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <Label htmlFor="reset-email">Email Address</Label>
                  <Input
                    id="reset-email"
                    type="email"
                    placeholder="you@example.com"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-11 bg-indigo-600 text-white hover:bg-indigo-700 font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending Reset Link..." : "Send Reset Link"}
                </Button>
              </form>
            ) : (
              <Button
                type="button"
                onClick={() => {
                  setMode("auth")
                  setResetSent(false)
                }}
                className="w-full h-11 bg-emerald-600 text-white hover:bg-emerald-700 font-semibold"
              >
                Return to Sign In
              </Button>
            )}

            <button
              type="button"
              onClick={() => {
                setMode("auth")
                setResetSent(false)
              }}
              className="mx-auto flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
            </button>
          </div>
        ) : (
          <>
            <DialogHeader className="space-y-2">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <DialogTitle className="text-center text-xl font-bold">Welcome to E-Mart</DialogTitle>
              <DialogDescription className="text-center">
                Sign in to track orders, view activity, and chat with verified sellers.
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="login" className="w-full mt-2">
              <TabsList className="grid w-full grid-cols-2 rounded-xl">
                <TabsTrigger value="login" className="rounded-lg">
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="register" className="rounded-lg">
                  Create Account
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4 mt-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="login-email">Email Address</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-password">Password</Label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetEmail(loginEmail)
                          setMode("forgot")
                        }}
                        className="text-xs font-semibold text-indigo-600 hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full h-11 font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? "Signing in..." : "Sign In"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register" className="space-y-4 mt-4">
                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="register-name">Full Name</Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="Alex Morgan"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="register-email">Email Address</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="you@example.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="register-password">Password</Label>
                      <Input
                        id="register-password"
                        type="password"
                        placeholder="••••••••"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        required
                        minLength={6}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="register-confirm">Confirm</Label>
                      <Input
                        id="register-confirm"
                        type="password"
                        placeholder="••••••••"
                        value={regConfirm}
                        onChange={(e) => setRegConfirm(e.target.value)}
                        required
                        minLength={6}
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-11 font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? "Creating account..." : "Create Free Account"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="flex items-center justify-center gap-1.5 pt-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5 text-emerald-600" />
              <span>256-bit encrypted • Buyer Protection included</span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
