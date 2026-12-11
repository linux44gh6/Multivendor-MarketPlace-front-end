import { Leaf } from "lucide-react"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}

export function Logo({ className, showTagline = false, inverted = false }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-green-800 text-white shadow-sm shadow-emerald-900/20">
        <Leaf className="h-5 w-5" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-extrabold tracking-tight",
            inverted ? "text-white" : "text-[#14221a]"
          )}
        >
          E-<span className="text-emerald-700">Mart</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-semibold uppercase tracking-widest",
              inverted ? "text-emerald-400" : "text-emerald-700"
            )}
          >
            Trusted Marketplace
          </span>
        )}
      </div>
    </div>
  )
}
