"use client"

import type React from "react"
import { useMemo, useState } from "react"
import { KeyRound, Eye, EyeOff, ShieldCheck, Mail, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/components/auth/auth-provider"
import { useNotifications } from "@/components/notifications/notification-provider"
import { useToast } from "@/components/ui/use-toast"

function getPasswordStrength(pw: string) {
  if (!pw) return { score: 0, label: "", barClass: "bg-slate-200", textClass: "text-slate-400" }
  let score = 0
  if (pw.length >= 8) score += 1
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1
  if (/\d/.test(pw)) score += 1
  if (/[^A-Za-z0-9]/.test(pw)) score += 1

  if (score <= 1) return { score: 1, label: "Weak", barClass: "bg-rose-500", textClass: "text-rose-600" }
  if (score === 2) return { score: 2, label: "Fair", barClass: "bg-amber-500", textClass: "text-amber-600" }
  if (score === 3) return { score: 3, label: "Good", barClass: "bg-indigo-500", textClass: "text-indigo-600" }
  return { score: 4, label: "Strong", barClass: "bg-emerald-500", textClass: "text-emerald-600" }
}

export function PasswordResetSection() {
  const { user, changePassword, requestPasswordReset } = useAuth()
  const { addNotification } = useNotifications()
  const { toast } = useToast()

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isSendingLink, setIsSendingLink] = useState(false)
  const [resetLinkSent, setResetLinkSent] = useState(false)

  const strength = useMemo(() => getPasswordStrength(newPassword), [newPassword])

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault()

    if (newPassword.length < 8) {
      toast({
        title: "Password too short",
        description: "Please use at least 8 characters for your new password.",
        variant: "destructive",
      })
      return
    }

    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords do not match",
        description: "New password and confirmation must match.",
        variant: "destructive",
      })
      return
    }

    if (currentPassword === newPassword) {
      toast({
        title: "Choose a different password",
        description: "Your new password must be different from your current password.",
        variant: "destructive",
      })
      return
    }

    setIsUpdating(true)
    try {
      await changePassword(currentPassword, newPassword)
      addNotification({
        type: "security",
        title: "Password updated",
        message: "Your E-Mart account password was changed successfully.",
        href: "/account",
      })
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      toast({
        title: "Password updated successfully",
        description: "Your account password has been reset securely.",
      })
    } catch {
      toast({
        title: "Could not update password",
        description: "Please verify your current password and try again.",
        variant: "destructive",
      })
    } finally {
      setIsUpdating(false)
    }
  }

  const handleSendResetEmail = async () => {
    if (!user?.email) return
    setIsSendingLink(true)
    try {
      await requestPasswordReset(user.email)
      setResetLinkSent(true)
      toast({
        title: "Reset link sent",
        description: `We sent a secure password reset link to ${user.email}.`,
      })
    } catch {
      toast({
        title: "Unable to send reset email",
        description: "Please try again in a moment.",
        variant: "destructive",
      })
    } finally {
      setIsSendingLink(false)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Reset &amp; Update Password</h2>
            <p className="text-xs text-slate-500">Keep your buyer account protected with a strong password.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" /> Encrypted
        </span>
      </div>

      <form onSubmit={handleUpdatePassword} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="current-password">Current Password</Label>
          <div className="relative">
            <Input
              id="current-password"
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowCurrent((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Toggle current password visibility"
            >
              {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="new-password">New Password</Label>
          <div className="relative">
            <Input
              id="new-password"
              type={showNew ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="pr-10"
              required
              minLength={8}
            />
            <button
              type="button"
              onClick={() => setShowNew((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Toggle new password visibility"
            >
              {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {newPassword && (
            <div className="space-y-1 pt-1">
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 rounded-full transition-colors ${
                      step <= strength.score ? strength.barClass : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
              <p className={`text-[11px] font-semibold ${strength.textClass}`}>
                Password strength: {strength.label}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm-new-password">Confirm New Password</Label>
          <Input
            id="confirm-new-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
            required
            minLength={8}
          />
        </div>

        <Button
          type="submit"
          disabled={isUpdating}
          className="w-full bg-indigo-600 text-white hover:bg-indigo-700 font-semibold"
        >
          {isUpdating ? "Updating Password..." : "Update Password"}
        </Button>
      </form>

      <Separator />

      {/* Email Reset Link Option */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          {resetLinkSent ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <Mail className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
          )}
          <div className="text-xs">
            <p className="font-semibold text-slate-800">
              {resetLinkSent ? "Reset email sent!" : "Forgot your current password?"}
            </p>
            <p className="text-slate-500 mt-0.5">
              {resetLinkSent
                ? `Check ${user?.email} for your secure reset link.`
                : `Send a one-time reset link to ${user?.email || "your email"}.`}
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isSendingLink || resetLinkSent}
          onClick={handleSendResetEmail}
          className="shrink-0 text-xs"
        >
          {isSendingLink ? "Sending..." : resetLinkSent ? "Sent" : "Send Reset Link"}
        </Button>
      </div>
    </div>
  )
}
