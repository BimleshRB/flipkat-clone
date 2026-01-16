"use client"

import { Button } from "@/components/ui/button"
import { MOCK_PRODUCTS } from "@/lib/mock-data"
import { ProductCard } from "@/components/product-card"
import { ChevronRight, Zap, TrendingUp, Award, Truck } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 8)

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-white py-16">
        <div className="container-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Welcome to ShopHub</h1>
              <p className="text-lg text-white/90 mb-6 text-balance">
                Discover millions of products at unbeatable prices. Fast shipping, easy returns.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Link href="/products">Shop Now</Link>
                </Button>
                <Button asChild size="lg" className="border-2 border-white text-white bg-transparent hover:bg-white/10">
                  <Link href="/products">Browse Categories</Link>
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/20 rounded-xl h-64 flex items-center justify-center backdrop-blur-sm">
                <img src="/shopping-banner.jpg" alt="Shopping banner" className="rounded-lg max-h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted py-8 border-b border-border">
        <div className="container-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-smooth">
              <Truck className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">Next day delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-smooth">
              <Award className="w-8 h-8 text-secondary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">Secure Payment</h3>
                <p className="text-sm text-muted-foreground">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-smooth">
              <TrendingUp className="w-8 h-8 text-accent flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">Easy Returns</h3>
                <p className="text-sm text-muted-foreground">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-smooth">
              <Zap className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">Always here to help</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container-lg py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
          <Button asChild variant="ghost" className="text-primary primary-text-hover">
            <Link href="/products" className="flex items-center gap-2">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="bg-gradient-to-r from-secondary to-secondary-light text-white py-12 mb-12 rounded-lg mx-4 sm:mx-6 lg:mx-8">
        <div className="container-lg">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-2">Special Offer</h3>
            <p className="text-white/90 mb-6 text-lg">Get up to 50% off on selected products. Limited time offer!</p>
            <Button asChild size="lg" className="bg-white text-secondary hover:bg-white/90">
              <Link href="/products">Shop Deals</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container-lg py-12">
        <h2 className="text-3xl font-bold text-foreground mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: "Electronics", icon: "📱" },
            { name: "Fashion", icon: "👕" },
            { name: "Home & Kitchen", icon: "🏠" },
            { name: "Sports & Outdoors", icon: "⚽" },
            { name: "Books", icon: "📚" },
            { name: "Beauty & Personal Care", icon: "💄" },
          ].map((category) => (
            <Link
              key={category.name}
              href={`/products?category=${category.name}`}
              className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-card hover:shadow transition-smooth group"
            >
              <div className="w-20 h-20 bg-input rounded-lg flex items-center justify-center text-4xl group-hover:bg-primary/10 transition-smooth">
                {category.icon}
              </div>
              <span className="text-sm font-medium text-center text-foreground">{category.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
