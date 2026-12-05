"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"

export function FlashSaleCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18)

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0")
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0")
  const secs = String(secondsLeft % 60).padStart(2, "0")

  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-950/30 px-5 py-4 backdrop-blur-md">
      <Clock className="h-5 w-5 text-amber-200" />
      <div>
        <p className="text-[11px] uppercase tracking-wider text-rose-100">Ends In</p>
        <p className="font-mono text-2xl font-extrabold tracking-wider">
          {hours}:{mins}:{secs}
        </p>
      </div>
    </div>
  )
}
