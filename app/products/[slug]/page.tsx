import { Suspense } from "react"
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

  if (!product) {
    notFound()
  }

  return (
    <main className="flex-1">
      <div className="container py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm mb-6">
          <Link href="/" className="text-muted-foreground hover:text-foreground">
            Início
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
                  Novo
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
                  <span className="ml-2 text-sm text-muted-foreground">{product.rating} (42 avaliações)</span>
                </div>
                <Separator orientation="vertical" className="mx-4 h-4" />
                <span className="text-sm text-muted-foreground">Código: {product.id}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-3xl font-bold">R$ {product.price.toFixed(2).replace(".", ",")}</div>
              <div className="text-sm text-muted-foreground">
                Em até 10x de R$ {(product.price / 10).toFixed(2).replace(".", ",")} sem juros
              </div>
              <div className="flex items-center text-sm text-green-600">
                <span className="font-medium">5% de desconto</span> no PIX ou Boleto
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="font-medium">Quantidade</h3>
              <ProductQuantity max={10} />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <AddToCartButton product={product} className="flex-1" />
              <Button variant="outline" size="icon">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Adicionar aos favoritos</span>
              </Button>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Truck className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium">Entrega</h4>
                  <p className="text-sm text-muted-foreground">Frete grátis para compras acima de R$ 199,00</p>
                  <Link href="#" className="text-sm text-primary hover:underline">
                    Calcular frete
                  </Link>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium">Disponibilidade</h4>
                  <p className="text-sm text-muted-foreground">Em estoque - entrega em até 2 dias úteis</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium">Garantia</h4>
                  <p className="text-sm text-muted-foreground">7 dias para devolução e 12 meses de garantia</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0">
            <TabsTrigger
              value="description"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary py-3"
            >
              Descrição
            </TabsTrigger>
            <TabsTrigger
              value="specifications"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary py-3"
            >
              Especificações
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary py-3"
            >
              Avaliações (42)
            </TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="pt-6">
            <div className="prose max-w-none">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl
                nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl
                nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.
              </p>
              <p>
                Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Sed
                euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.
              </p>
              <h3>Características</h3>
              <ul>
                <li>Alta qualidade e durabilidade</li>
                <li>Design moderno e elegante</li>
                <li>Fácil de usar e limpar</li>
                <li>Compatível com diversos dispositivos</li>
                <li>Garantia de 12 meses do fabricante</li>
              </ul>
            </div>
          </TabsContent>
          <TabsContent value="specifications" className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-4">Informações Técnicas</h3>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Marca</div>
                    <div>BrazilMart</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Modelo</div>
                    <div>XYZ-2023</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Dimensões</div>
                    <div>10 x 15 x 5 cm</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Peso</div>
                    <div>0.5 kg</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-2 border-b">
                    <div className="text-muted-foreground">Cor</div>
                    <div>Preto</div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-4">Conteúdo da Embalagem</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>1x Produto principal</li>
                  <li>1x Manual de instruções</li>
                  <li>1x Certificado de garantia</li>
                  <li>1x Cabo de alimentação</li>
                </ul>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="pt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Avaliações dos Clientes</h3>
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
                      {product.rating} de 5 ({42} avaliações)
                    </span>
                  </div>
                </div>
                <Button>Escrever Avaliação</Button>
              </div>

              <Separator />

              {/* Sample Reviews */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="font-medium">Maria Silva</div>
                      <Separator orientation="vertical" className="mx-2 h-4" />
                      <div className="text-sm text-muted-foreground">12/04/2023</div>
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
                    Produto excelente! Superou minhas expectativas. Entrega rápida e bem embalado. Recomendo a todos.
                  </p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="font-medium">João Santos</div>
                      <Separator orientation="vertical" className="mx-2 h-4" />
                      <div className="text-sm text-muted-foreground">28/03/2023</div>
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
                  <p className="text-sm">
                    Bom produto, mas demorou um pouco para chegar. A qualidade é boa e atendeu às minhas necessidades.
                  </p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="font-medium">Ana Oliveira</div>
                      <Separator orientation="vertical" className="mx-2 h-4" />
                      <div className="text-sm text-muted-foreground">15/03/2023</div>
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
                    Simplesmente perfeito! Já é o segundo que compro. Qualidade impecável e preço justo.
                  </p>
                </div>
              </div>

              <div className="flex justify-center mt-6">
                <Button variant="outline">Ver Mais Avaliações</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Produtos Relacionados</h2>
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
