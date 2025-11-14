"use client"
import { Suspense, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, Star, Truck, Clock, Shield, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ProductQuantity } from "@/components/product/product-quantity"
import { ProductGallery } from "@/components/product/product-gallery"
import { AddToCartButton } from "@/components/product/add-to-cart-button"
import { RelatedProducts } from "@/components/product/related-products"
import { getProductBySlug } from "@/lib/products"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)
  const [quantity,setQuantity]=useState(0)
  if (!product) {
    notFound()
  }

  return (
    <main className="flex-1">
      <div className="container py-8">
        <nav className="flex items-center text-sm mb-6">
          <Link href="/" className="text-muted-foreground hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground" />
          <Link href="/products" className="text-muted-foreground hover:text-foreground">
            Products
          </Link>
          <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground" />
          <Link
            href={`/categorias/${product.category.toLowerCase()}`}
            className="text-muted-foreground hover:text-foreground"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground" />
          <span className="font-medium">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Product Gallery */}
          <div>
            <ProductGallery images={product.images} name={product.name} />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {product.isNew && (
                <Badge className="mb-2" variant="secondary">
                  New
                </Badge>
              )}
              <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
              <div className="flex items-center mt-2">
                <div className="flex items-center">
                  {Array(5)
                    .fill(null)
                    .map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  <span className="ml-2 text-sm text-muted-foreground">{product.rating} (42 reviews)</span>
                </div>
                <Separator orientation="vertical" className="mx-4 h-4" />
                <span className="text-sm text-muted-foreground">Product ID: {product.id}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-3xl font-bold">${product.price.toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">
                Up to 10 installments of ${(product.price / 10).toFixed(2)} with no interest
              </div>
              <div className="flex items-center text-sm text-green-600">
                <span className="font-medium">5% discount</span> on Credit Card
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="font-medium">Quantity</h3>
              <ProductQuantity max={10} setSingleProductQuantity={setQuantity}/>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <AddToCartButton product={product} className="flex-1" />
              <Link href={`/singlecheckout?product=${product.id}?quantity=${quantity}`} className="flex-1">
                <Button className="w-full" variant="default">
                  Buy Now
                </Button>
              </Link>
              <Button variant="outline" size="icon">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Add to Favorites</span>
              </Button>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Truck className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium">Shipping</h4>
                  <p className="text-sm text-muted-foreground">Free shipping on orders over $199.00</p>
                  <Link href="#" className="text-sm text-primary hover:underline">
                    Calculate shipping
                  </Link>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium">Availability</h4>
                  <p className="text-sm text-muted-foreground">In stock - delivery within 2 business days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium">Warranty</h4>
                  <p className="text-sm text-muted-foreground">7 days for returns and 12 months warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0">
            <TabsTrigger
              value="description"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary py-3"
            >
              Description
            </TabsTrigger>
            <TabsTrigger
              value="specifications"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary py-3"
            >
              Specifications
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary py-3"
            >
              Reviews (42)
            </TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="pt-6">
            <div className="prose max-w-none">
              <p>
                This is a premium quality product that combines functionality with elegant design. Crafted with
                attention to detail and built to last, it delivers exceptional performance and reliability for everyday
                use.
              </p>
              <p>
                Whether you're a professional or a casual user, this product offers versatility and ease of use.
                Experience the difference that quality makes with our carefully selected materials and expert
                craftsmanship.
              </p>
              <h3>Features</h3>
              <ul>
                <li>High quality and durability</li>
                <li>Modern and elegant design</li>
                <li>Easy to use and clean</li>
                <li>Compatible with various devices</li>
                <li>12 months manufacturer warranty</li>
              </ul>
            </div>
          </TabsContent>
          <TabsContent value="specifications" className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-4">Technical Information</h3>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Brand</div>
                    <div>BrazilMart</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Model</div>
                    <div>XYZ-2023</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Dimensions</div>
                    <div>10 x 15 x 5 cm</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Weight</div>
                    <div>0.5 kg</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Color</div>
                    <div>Black</div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-4">Package Contents</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>1x Main Product</li>
                  <li>1x Instruction Manual</li>
                  <li>1x Warranty Certificate</li>
                  <li>1x Power Cable</li>
                </ul>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="pt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Customer Reviews</h3>
                  <div className="flex items-center mt-1">
                    <div className="flex">
                      {Array(5)
                        .fill(null)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                    </div>
                    <span className="ml-2 text-muted-foreground">
                      {product.rating} out of 5 ({42} reviews)
                    </span>
                  </div>
                </div>
                <Button>Write a Review</Button>
              </div>

              <Separator />

              {/* Sample Reviews */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="font-medium">Maria Silva</div>
                      <Separator orientation="vertical" className="mx-2 h-4" />
                      <div className="text-sm text-muted-foreground">04/12/2023</div>
                    </div>
                    <div className="flex">
                      {Array(5)
                        .fill(null)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < 5 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                    </div>
                  </div>
                  <p className="text-sm">
                    Excellent product! Exceeded my expectations. Fast delivery and well packaged. Highly recommend to
                    everyone.
                  </p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="font-medium">John Santos</div>
                      <Separator orientation="vertical" className="mx-2 h-4" />
                      <div className="text-sm text-muted-foreground">03/28/2023</div>
                    </div>
                    <div className="flex">
                      {Array(5)
                        .fill(null)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                    </div>
                  </div>
                  <p className="text-sm">Good product, but took a while to arrive. Quality is good and met my needs.</p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="font-medium">Ana Oliveira</div>
                      <Separator orientation="vertical" className="mx-2 h-4" />
                      <div className="text-sm text-muted-foreground">03/15/2023</div>
                    </div>
                    <div className="flex">
                      {Array(5)
                        .fill(null)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < 5 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                    </div>
                  </div>
                  <p className="text-sm">
                    Simply perfect! Already bought a second one. Impeccable quality and fair price.
                  </p>
                </div>
              </div>

              <div className="flex justify-center mt-6">
                <Button variant="outline">View More Reviews</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <Suspense fallback={<RelatedProductsSkeleton />}>
            <RelatedProducts categoryId={product.category} currentProductId={product.id} />
          </Suspense>
        </section>
      </div>
    </main>
  )
}

function RelatedProductsSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array(5)
        .fill(null)
        .map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
    </div>
  )
}
