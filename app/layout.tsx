import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { Toaster } from "@/components/ui/toaster"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/components/cart/cart-provider"
import { AuthProvider } from "@/components/auth/auth-provider"
import { WishlistProvider } from "@/components/wishlist/wishlist-provider"
import { NotificationProvider } from "@/components/notifications/notification-provider"
import { CurrencyProvider } from "@/components/currency/currency-provider"
import { SupportChatProvider } from "@/components/support/support-chat-provider"
import { SupportChatWidget } from "@/components/support/support-chat-widget"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

import "./globals.css"

export const metadata: Metadata = {
  title: "Velora by Bsellium Ltd. — Global Multi-Vendor Marketplace",
  description:
    "Shop verified global brands and authentic Gram Bangla women-led handicraft stores on Velora by Bsellium Ltd., backed by Escrow Buyer Protection and 24/7 live support.",
  icons: {
    icon: [{ url: "/emart-logo.svg", type: "image/svg+xml" }],
    shortcut: "/emart-logo.svg",
    apple: "/emart-logo.svg",
  },
  keywords: [
    "ecommerce",
    "multi-vendor marketplace",
    "online shopping",
    "electronics",
    "fashion",
    "home",
    "verified sellers",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-slate-50/40 font-sans antialiased text-slate-900", GeistSans.variable, GeistSans.className)}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <CurrencyProvider>
            <AuthProvider>
              <NotificationProvider>
                <CartProvider>
                  <WishlistProvider>
                    <SupportChatProvider>
                      <div className="relative flex min-h-screen flex-col">
                        <Header />
                        <main role="main" className="flex-1">
                          {children}
                        </main>
                        <Footer />
                      </div>
                      <SupportChatWidget />
                      <Toaster />
                    </SupportChatProvider>
                  </WishlistProvider>
                </CartProvider>
              </NotificationProvider>
            </AuthProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
