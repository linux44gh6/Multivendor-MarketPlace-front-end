import { revalidatePath, revalidateTag } from "next/cache"
import { NextResponse } from "next/server"

/**
 * On-Demand Revalidation Webhook for Nest.js Multi-Vendor Backend
 *
 * Call this endpoint from Nest.js whenever a product price, stock, category,
 * or vendor store is created/updated/deleted.
 *
 * Example Nest.js call:
 * POST https://your-storefront.com/api/revalidate
 * Headers:
 *   Content-Type: application/json
 *   x-revalidate-secret: <REVALIDATE_SECRET>
 * Body:
 *   {
 *     "tags": ["products", "product:novaphone-pro-5g", "category:electronics"],
 *     "paths": ["/", "/products", "/products/novaphone-pro-5g"]
 *   }
 */
export async function POST(request: Request) {
  try {
    const configuredSecret = process.env.REVALIDATE_SECRET
    const headerSecret =
      request.headers.get("x-revalidate-secret") ||
      request.headers.get("authorization")?.replace(/^Bearer\s+/i, "")

    const body = await request.json().catch(() => ({}))
    const providedSecret = headerSecret || body?.secret

    if (configuredSecret && providedSecret !== configuredSecret) {
      return NextResponse.json({ revalidated: false, message: "Invalid revalidation secret" }, { status: 401 })
    }

    const tags: string[] = Array.isArray(body?.tags) ? body.tags : []
    const paths: string[] = Array.isArray(body?.paths) ? body.paths : []

    // Convenience shortcuts for Nest.js entity events
    if (typeof body?.productSlug === "string" && body.productSlug.trim()) {
      const slug = body.productSlug.trim()
      tags.push("products", `product:${slug}`)
      paths.push(`/products/${slug}`, "/products", "/")
    }

    if (typeof body?.categorySlug === "string" && body.categorySlug.trim()) {
      const cat = body.categorySlug.trim()
      tags.push("categories", `category:${cat}`)
      paths.push("/products", "/")
    }

    if (typeof body?.vendorSlug === "string" && body.vendorSlug.trim()) {
      const vendor = body.vendorSlug.trim()
      tags.push("vendors", `vendor:${vendor}`)
      paths.push(`/vendors/${vendor}`, "/vendors", "/")
    }

    const uniqueTags = Array.from(new Set(tags))
    const uniquePaths = Array.from(new Set(paths))

    for (const tag of uniqueTags) {
      revalidateTag(tag)
    }

    for (const path of uniquePaths) {
      revalidatePath(path)
    }

    // Default fallback if no specific tag/path passed
    if (uniqueTags.length === 0 && uniquePaths.length === 0) {
      revalidateTag("products")
      revalidatePath("/")
      revalidatePath("/products")
    }

    return NextResponse.json({
      revalidated: true,
      revalidatedTags: uniqueTags,
      revalidatedPaths: uniquePaths,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      {
        revalidated: false,
        message: error instanceof Error ? error.message : "Revalidation failed",
      },
      { status: 500 }
    )
  }
}
