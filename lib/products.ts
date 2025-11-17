// This is a mock implementation for demo purposes
// In a real application, this would be replaced with actual database queries

interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  category: string
  rating: number
  isNew?: boolean
  isOnSale?: boolean
  salePrice?: number
  stock: number
  sku: string
  weight: number
  dimensions: {
    width: number
    height: number
    length: number
  }
  features: string[]
  tags: string[]
}

const products: Product[] = [
  {
    id: "1",
    name: "Smartphone Galaxy A54",
    slug: "smartphone-galaxy-a54",
    description: "Um smartphone avançado com câmera de alta resolução e bateria de longa duração.",
    price: 1899.99,
    images: ["/placeholder.svg?key=b9gua"],
    category: "Eletrônicos",
    rating: 4.5,
    isNew: true,
    stock: 45,
    sku: "SM-A54-128-BLK",
    weight: 0.5,
    dimensions: {
      width: 7.5,
      height: 15.5,
      length: 1.0,
    },
    features: ["Tela AMOLED de 6.4 polegadas", "Câmera de 64MP", "Bateria de 5000mAh", "128GB de armazenamento"],
    tags: ["smartphone", "android", "samsung", "galaxy"],
  },
  {
    id: "2",
    name: "Tênis Esportivo Runner",
    slug: "tenis-esportivo-runner",
    description: "Tênis confortável e leve, ideal para corridas e atividades físicas.",
    price: 299.9,
    images: ["/running-shoes-on-track.png"],
    category: "Esportes",
    rating: 4.2,
    isNew: true,
    stock: 12,
    sku: "TS-RUN-42-BLK",
    weight: 0.3,
    dimensions: {
      width: 10.5,
      height: 8.0,
      length: 30.0,
    },
    features: ["Material respirável", "Solado antiderrapante", "Amortecimento extra", "Leve e confortável"],
    tags: ["tênis", "corrida", "esporte", "calçado"],
  },
  {
    id: "3",
    name: "Cafeteira Elétrica Programável",
    slug: "cafeteira-eletrica-programavel",
    description: "Cafeteira com timer programável e sistema de filtragem avançado.",
    price: 349.9,
    images: ["/modern-coffee-maker.png"],
    category: "Casa e Decoração",
    rating: 4.7,
    isNew: true,
    stock: 28,
    sku: "CF-PRG-220-SLV",
    weight: 2.5,
    dimensions: {
      width: 20.0,
      height: 35.0,
      length: 25.0,
    },
    features: [
      "Capacidade para 12 xícaras",
      "Timer programável",
      "Sistema anti-gotejamento",
      "Desligamento automático",
    ],
    tags: ["cafeteira", "eletrodoméstico", "café", "cozinha"],
  },
  {
    id: "4",
    name: "Vestido Floral Verão",
    slug: "vestido-floral-verao",
    description: "Vestido leve com estampa floral, perfeito para os dias quentes de verão.",
    price: 159.9,
    images: ["/floral-dress.png"],
    category: "Moda",
    rating: 4.3,
    isNew: true,
    stock: 0,
    sku: "VS-FLR-M-MLT",
    weight: 0.2,
    dimensions: {
      width: 40.0,
      height: 2.0,
      length: 60.0,
    },
    features: ["Tecido leve e fresco", "Estampa floral exclusiva", "Disponível em vários tamanhos", "Fácil de lavar"],
    tags: ["vestido", "moda feminina", "verão", "floral"],
  },
  {
    id: "5",
    name: "Kit Skincare Facial",
    slug: "kit-skincare-facial",
    description: "Kit completo para cuidados com a pele, incluindo limpador, tônico e hidratante.",
    price: 189.9,
    images: ["/placeholder.svg?key=vx657"],
    category: "Beleza",
    rating: 4.8,
    isNew: true,
    stock: 32,
    sku: "SK-FCL-PRO-KIT",
    weight: 0.8,
    dimensions: {
      width: 15.0,
      height: 10.0,
      length: 20.0,
    },
    features: [
      "Produtos dermatologicamente testados",
      "Livre de parabenos",
      "Para todos os tipos de pele",
      "Resultados em até 2 semanas",
    ],
    tags: ["skincare", "beleza", "cuidados com a pele", "facial"],
  },
    {
    id: "6",
    name: "Kit Skincare Facial",
    slug: "kit-skincare-facial",
    description: "Kit completo para cuidados com a pele, incluindo limpador, tônico e hidratante.",
    price: 189.9,
    images: ["/placeholder.svg?key=vx657"],
    category: "Beleza",
    rating: 4.8,
    isNew: true,
    stock: 32,
    sku: "SK-FCL-PRO-KIT",
    weight: 0.8,
    dimensions: {
      width: 15.0,
      height: 10.0,
      length: 20.0,
    },
    features: [
      "Produtos dermatologicamente testados",
      "Livre de parabenos",
      "Para todos os tipos de pele",
      "Resultados em até 2 semanas",
    ],
    tags: ["skincare", "beleza", "cuidados com a pele", "facial"],
  },
    {
    id: "7",
    name: "Kit Skincare Facial",
    slug: "kit-skincare-facial",
    description: "Kit completo para cuidados com a pele, incluindo limpador, tônico e hidratante.",
    price: 189.9,
    images: ["/placeholder.svg?key=vx657"],
    category: "Beleza",
    rating: 4.8,
    isNew: true,
    stock: 32,
    sku: "SK-FCL-PRO-KIT",
    weight: 0.8,
    dimensions: {
      width: 15.0,
      height: 10.0,
      length: 20.0,
    },
    features: [
      "Produtos dermatologicamente testados",
      "Livre de parabenos",
      "Para todos os tipos de pele",
      "Resultados em até 2 semanas",
    ],
    tags: ["skincare", "beleza", "cuidados com a pele", "facial"],
  },
    {
    id: "8",
    name: "Kit Skincare Facial",
    slug: "kit-skincare-facial",
    description: "Kit completo para cuidados com a pele, incluindo limpador, tônico e hidratante.",
    price: 189.9,
    images: ["/placeholder.svg?key=vx657"],
    category: "Beleza",
    rating: 4.8,
    isNew: true,
    stock: 32,
    sku: "SK-FCL-PRO-KIT",
    weight: 0.8,
    dimensions: {
      width: 15.0,
      height: 10.0,
      length: 20.0,
    },
    features: [
      "Produtos dermatologicamente testados",
      "Livre de parabenos",
      "Para todos os tipos de pele",
      "Resultados em até 2 semanas",
    ],
    tags: ["skincare", "beleza", "cuidados com a pele", "facial"],
  },
    {
    id: "9",
    name: "Kit Skincare Facial",
    slug: "kit-skincare-facial",
    description: "Kit completo para cuidados com a pele, incluindo limpador, tônico e hidratante.",
    price: 189.9,
    images: ["/placeholder.svg?key=vx657"],
    category: "Beleza",
    rating: 4.8,
    isNew: true,
    stock: 32,
    sku: "SK-FCL-PRO-KIT",
    weight: 0.8,
    dimensions: {
      width: 15.0,
      height: 10.0,
      length: 20.0,
    },
    features: [
      "Produtos dermatologicamente testados",
      "Livre de parabenos",
      "Para todos os tipos de pele",
      "Resultados em até 2 semanas",
    ],
    tags: ["skincare", "beleza", "cuidados com a pele", "facial"],
  },
    {
    id: "10",
    name: "Kit Skincare Facial",
    slug: "kit-skincare-facial",
    description: "Kit completo para cuidados com a pele, incluindo limpador, tônico e hidratante.",
    price: 189.9,
    images: ["/placeholder.svg?key=vx657"],
    category: "Beleza",
    rating: 4.8,
    isNew: true,
    stock: 32,
    sku: "SK-FCL-PRO-KIT",
    weight: 0.8,
    dimensions: {
      width: 15.0,
      height: 10.0,
      length: 20.0,
    },
    features: [
      "Produtos dermatologicamente testados",
      "Livre de parabenos",
      "Para todos os tipos de pele",
      "Resultados em até 2 semanas",
    ],
    tags: ["skincare", "beleza", "cuidados com a pele", "facial"],
  },
]

export function getProducts(limit?: number) {
  if (limit) {
    return products.slice(0, limit)
  }
  return products
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(category: string, limit?: number) {
  const filtered = products.filter((product) => product.category.toLowerCase() === category.toLowerCase())

  if (limit) {
    return filtered.slice(0, limit)
  }

  return filtered
}

export function getRelatedProducts(categoryId: string, currentProductId: string, limit = 5) {
  return products
    .filter((product) => product.category === categoryId && product.id !== currentProductId)
    .slice(0, limit)
}

export function searchProducts(query: string) {
  const searchTerms = query.toLowerCase().split(" ")

  return products.filter((product) => {
    const searchableText = `
      ${product.name.toLowerCase()} 
      ${product.description.toLowerCase()} 
      ${product.category.toLowerCase()} 
      ${product.tags.join(" ").toLowerCase()}
    `

    return searchTerms.every((term) => searchableText.includes(term))
  })
}

export function getFeaturedProducts(limit = 5) {
  // In a real app, you might have a "featured" flag on products
  // For this demo, we'll just return the first few products
  return products.slice(0, limit)
}
