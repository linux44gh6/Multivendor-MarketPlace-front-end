import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

interface CategoryItem {
  name: string
  slug: string
  image: string
  description: string
}

interface CategoryShowcaseProps {
  title: string
  subtitle?: string
  categories: CategoryItem[]
}

export function CategoryShowcase({ title, subtitle, categories }: CategoryShowcaseProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        <Link
          href="/products"
          className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-700"
        >
          View all
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/products?category=${category.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="font-semibold text-sm sm:text-base leading-tight">{category.name}</h3>
                <p className="mt-0.5 text-xs text-white/80 line-clamp-1 hidden sm:block">{category.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
