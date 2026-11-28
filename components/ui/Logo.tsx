import { ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}

export function Logo({ className, showTagline = false, inverted = false }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-sm shadow-emerald-600/25">
        <ShoppingBag className="h-5 w-5 stroke-[2.2]" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-extrabold tracking-tight",
            inverted ? "text-white" : "text-slate-900"
          )}
        >
          E-<span className="text-emerald-600">Mart</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-semibold uppercase tracking-widest",
              inverted ? "text-slate-400" : "text-slate-500"
            )}
          >
            Trusted Marketplace
          </span>
        )}
      </div>
    </div>
  )
}
