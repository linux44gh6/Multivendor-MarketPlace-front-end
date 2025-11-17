import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/components/cart/cart-provider"
import { AuthProvider } from "@/components/auth/auth-provider"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

import "./globals.css"

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "E-Mart - Your Online Marketplace",
  description:
    "E-Mart is your go-to online marketplace for electronics, fashion, and lifestyle products. Fast shipping and secure checkout.",
  authors: [{ name: "E-Mart Team" }],
  keywords: [
    "ecommerce",
    "online store",
    "shopping",
    "electronics",
    "fashion",
    "lifestyle",
    "home",
  ],
  viewport: "width=device-width, initial-scale=1.0",
  generator: "E-Mart Platform v1",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "E-Mart - Your Online Marketplace",
    description:
      "Shop electronics, fashion, and lifestyle products at E-Mart. Enjoy fast shipping and secure checkout.",
    url: "https://www.e-mart.com",
    siteName: "E-Mart",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "E-Mart Online Store",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Mart - Your Online Marketplace",
    description:
      "Shop electronics, fashion, and lifestyle products at E-Mart. Enjoy fast shipping and secure checkout.",
    creator: "@emart_store",
    images: ["/og-image.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased text-gray-900",
          fontSans.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <AuthProvider>
            <CartProvider>
              <div className="relative flex min-h-screen flex-col">
                <Header />
                <main role="main" className="flex-1">
                  {children}
                </main>
                <Footer />
              </div>
              <Toaster />
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
