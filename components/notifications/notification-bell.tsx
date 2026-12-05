"use client"

import Link from "next/link"
import { Bell, ShieldCheck, Package, Tag, MessageCircle, CheckCheck, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useAuth } from "@/components/auth/auth-provider"
import { useNotifications, type NotificationType } from "@/components/notifications/notification-provider"
import { cn, formatDateTime } from "@/lib/utils"

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case "security":
      return { Icon: ShieldCheck, color: "bg-teal-100 text-teal-700" }
    case "order":
      return { Icon: Package, color: "bg-emerald-100 text-emerald-700" }
    case "promo":
      return { Icon: Tag, color: "bg-amber-100 text-amber-700" }
    case "chat":
      return { Icon: MessageCircle, color: "bg-indigo-100 text-indigo-700" }
  }
}

export function NotificationBell() {
  const { isAuthenticated } = useAuth()
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotifications } = useNotifications()

  if (!isAuthenticated) return null

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="relative h-10 w-10 rounded-full text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white hover:bg-indigo-600 ring-2 ring-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl p-0 shadow-xl border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-slate-900 to-teal-950 px-4 py-3 text-white rounded-t-2xl">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-emerald-400" />
            <h3 className="text-sm font-bold">Notifications</h3>
            {unreadCount > 0 && (
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                {unreadCount} new
              </span>
            )}
          </div>
          {notifications.length > 0 && (
            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                  title="Mark all as read"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={clearNotifications}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-rose-300"
                title="Clear all"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* List */}
        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
          {notifications.length > 0 ? (
            notifications.map((item) => {
              const { Icon, color } = getNotificationIcon(item.type)
              const content = (
                <div
                  onClick={() => markAsRead(item.id)}
                  className={cn(
                    "flex items-start gap-3 p-3.5 transition-colors cursor-pointer",
                    item.read ? "bg-white hover:bg-slate-50" : "bg-indigo-50/40 hover:bg-indigo-50/70"
                  )}
                >
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", color)}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900 truncate">{item.title}</p>
                      {!item.read && <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-600" />}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 leading-relaxed line-clamp-2">{item.message}</p>
                    <p className="mt-1 text-[10px] text-slate-400">{formatDateTime(item.timestamp)}</p>
                  </div>
                </div>
              )

              return item.href ? (
                <Link key={item.id} href={item.href} className="block">
                  {content}
                </Link>
              ) : (
                <div key={item.id}>{content}</div>
              )
            })
          ) : (
            <div className="py-10 text-center px-4">
              <Bell className="mx-auto h-8 w-8 text-slate-300 mb-2" />
              <p className="text-sm font-semibold text-slate-700">All caught up!</p>
              <p className="text-xs text-slate-400 mt-0.5">
                Order alerts, security updates, and deals will appear here.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 bg-slate-50/70 p-2.5 text-center rounded-b-2xl">
          <Link href="/activity" className="text-xs font-semibold text-emerald-700 hover:underline">
            View Full Activity Center →
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  )
}
