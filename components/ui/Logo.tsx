import { Globe2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}

export function Logo({ className, showTagline = false, inverted = false }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-md shadow-blue-600/30">
        <Globe2 className="h-5 w-5 stroke-[2.2]" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-950 bg-amber-400" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-black tracking-tight",
            inverted ? "text-white" : "text-slate-950"
          )}
        >
          E-<span className={inverted ? "text-amber-400" : "text-blue-600"}>Mart</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em]",
              inverted ? "text-blue-200/80" : "text-slate-500"
            )}
          >
            Global Marketplace
          </span>
        )}
      </div>
    </div>
  )
}
