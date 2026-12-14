"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import {
  ShieldCheck,
  FileText,
  Search,
  Lock,
  RotateCcw,
  Truck,
  CreditCard,
  Store,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Mail,
} from "lucide-react"
import { MARKETPLACE_POLICIES } from "@/components/policies/policy-data"
import { cn } from "@/lib/utils"

const POLICY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  terms: FileText,
  privacy: Lock,
  returns: RotateCcw,
  "buyer-protection": ShieldCheck,
  shipping: Truck,
  payment: CreditCard,
  seller: Store,
  "anti-fraud": ShieldAlert,
}

export default function PoliciesPage() {
  const [selectedId, setSelectedId] = useState<string>("all")
  const [q, setQ] = useState("")

  const filteredPolicies = useMemo(() => {
    const term = q.trim().toLowerCase()
    return MARKETPLACE_POLICIES.filter((policy) => {
      if (selectedId !== "all" && policy.id !== selectedId) return false
      if (!term) return true
      const hay = [
        policy.title,
        policy.summary,
        policy.badge,
        ...policy.clauses.flatMap((c) => [c.heading, c.body, ...(c.bullets || [])]),
      ]
        .join(" ")
        .toLowerCase()
      return hay.includes(term)
    })
  }, [selectedId, q])

  return (
    <div className="bg-slate-50/70 min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#0d2b1d] via-[#14432b] to-[#0f291e] text-white py-12 border-b border-emerald-900">
        <div className="container space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 border border-emerald-300/30 px-3.5 py-1 text-xs font-bold text-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Bsellium Ltd. • Legal &amp; Marketplace Trust Center
          </div>
          <div className="max-w-3xl space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Marketplace Policies &amp; Legal Center
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
              Transparent rules protecting every shopper, verified merchant, and Gram Bangla woman
              artisan on our platform.
            </p>
          </div>

          <div className="relative max-w-md pt-1">
            <Search className="pointer-events-none absolute left-3.5 top-4 h-4 w-4 text-emerald-200/70" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search policies (e.g. refund, COD, SSLCommerz, vendor)..."
              className="w-full rounded-xl border border-white/20 bg-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-emerald-100/60 focus:border-emerald-300 focus:bg-white/15 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sticky Sidebar */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-1.5">
            <div className="px-2.5 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              All Platform Policies
            </div>
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={cn(
                "w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer",
                selectedId === "all"
                  ? "bg-emerald-700 text-white"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-800",
              )}
            >
              <span>View All ({MARKETPLACE_POLICIES.length})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {MARKETPLACE_POLICIES.map((p) => {
              const Icon = POLICY_ICONS[p.id] || FileText
              const active = selectedId === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors text-left cursor-pointer",
                    active
                      ? "bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-emerald-700" : "text-slate-400",
                    )}
                  />
                  <span className="truncate">{p.shortTitle}</span>
                </button>
              )
            })}

            <div className="pt-3 mt-3 border-t border-slate-100 px-2 space-y-2">
              <div className="text-[11px] font-bold text-slate-700">Need Legal or Order Help?</div>
              <Link
                href="/support"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact Bsellium Ltd. Support
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Policy Cards */}
        <div className="lg:col-span-9 space-y-6">
          {filteredPolicies.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
              <div className="text-sm font-bold text-slate-800">No matching policy clauses found</div>
              <p className="text-xs text-slate-500">Try clearing your search filter.</p>
            </div>
          ) : (
            filteredPolicies.map((policy) => {
              const Icon = POLICY_ICONS[policy.id] || FileText
              return (
                <article
                  key={policy.id}
                  id={policy.id}
                  className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden scroll-mt-24"
                >
                  <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-5 flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-lg font-extrabold text-slate-900">{policy.title}</h2>
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                            {policy.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 max-w-2xl">{policy.summary}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Updated: {policy.lastUpdated}
                    </span>
                  </div>

                  <div className="p-6 space-y-5">
                    {policy.clauses.map((clause) => (
                      <div key={clause.heading} className="space-y-2">
                        <h3 className="text-sm font-bold text-slate-900">{clause.heading}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{clause.body}</p>
                        {clause.bullets && clause.bullets.length > 0 && (
                          <ul className="space-y-1.5 pt-1">
                            {clause.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                              >
                                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
