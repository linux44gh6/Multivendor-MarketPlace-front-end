import Link from "next/link"
import { SearchX, ArrowLeft, Store } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container py-20">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <SearchX className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Page Not Found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The page or product you&apos;re looking for may have moved or is no longer available.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="bg-emerald-600 text-white hover:bg-emerald-700">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/products">
              <Store className="mr-2 h-4 w-4" />
              Browse Products
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
