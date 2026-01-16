import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ShopHub - Online Shopping",
  description: "Shop a wide range of products at unbeatable prices. Fast delivery and easy returns.",
  viewport: {
    width: "device-width",
    initialScale: 1,
    userScalable: false,
    maximumScale: 1,
    viewportFit: "cover",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Analytics />
        <ScrollToTop />
      </body>
    </html>
  )
}
