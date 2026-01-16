"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { MOCK_PRODUCTS, generateMockProducts } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"
import { useAuth } from "@/hooks/useAuth"
import { Star, Heart, Share2, Truck, Shield, RotateCcw, Check } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string
  const { addToCart } = useCart()
  const { user } = useAuth()

  // Find product
  const allProducts = [...MOCK_PRODUCTS, ...generateMockProducts(100).slice(MOCK_PRODUCTS.length)]
  const product = allProducts.find((p) => p.id === productId)

  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) {
    return (
      <div className="container-lg py-12 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">Product Not Found</h1>
        <p className="text-muted-foreground mb-4">The product you're looking for doesn't exist.</p>
        <Button asChild>
          <Link href="/products">Back to Products</Link>
        </Button>
      </div>
    )
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const handleAddToCart = () => {
    addToCart(product.id, quantity, product.price)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleBuyNow = () => {
    addToCart(product.id, quantity, product.price)
    router.push("/checkout")
  }

  return (
    <div className="container-lg py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary">
          Products
        </Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-primary">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Image Gallery */}
        <div>
          {/* Main Image */}
          <div className="bg-muted rounded-lg overflow-hidden mb-4 aspect-square flex items-center justify-center">
            <img
              src={product.images[selectedImage] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((image, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                  idx === selectedImage ? "border-primary" : "border-border hover:border-muted-foreground"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Button onClick={() => setIsWishlisted(!isWishlisted)} variant="outline" className="flex-1 gap-2">
              <Heart className={`w-4 h-4 ${isWishlisted ? "fill-destructive text-destructive" : ""}`} />
              {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            </Button>
            <Button variant="outline" className="flex-1 gap-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
          </div>
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              <Star className="w-5 h-5 fill-accent text-accent" />
              <span className="text-lg font-bold text-foreground ml-1">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews.toLocaleString()} reviews)</span>
          </div>

          {/* Price */}
          <div className="mb-6 pb-6 border-b border-border">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-3xl font-bold text-primary">₹{product.price.toLocaleString("en-IN")}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-lg font-bold text-destructive">{discount}% off</span>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Inclusive of all taxes</p>
          </div>

          {/* Seller Info */}
          <div className="mb-6 pb-6 border-b border-border">
            <p className="text-sm text-muted-foreground mb-2">Sold by:</p>
            <div className="flex items-center gap-3">
              <div>
                <h3 className="font-semibold text-foreground">{product.seller.name}</h3>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="text-foreground">{product.seller.rating}</span>
                  <span className="text-muted-foreground">(seller rating)</span>
                </div>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/products?seller=${product.seller.id}`}>View Store</Link>
              </Button>
            </div>
          </div>

          {/* Stock Status */}
          <div className="mb-6 pb-6 border-b border-border">
            <div
              className={`flex items-center gap-2 font-semibold ${
                product.stock > 10 ? "text-success" : product.stock > 0 ? "text-accent" : "text-destructive"
              }`}
            >
              <Check className="w-5 h-5" />
              {product.stock > 10
                ? `In Stock (${product.stock} items available)`
                : product.stock > 0
                  ? `Only ${product.stock} left in stock`
                  : "Out of stock"}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="text-sm font-semibold text-foreground mb-2 block">Quantity:</label>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity === 1 || product.stock === 0}
                  className="px-3 py-2 hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  −
                </button>
                <span className="px-4 py-2 font-semibold text-foreground">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock || product.stock === 0}
                  className="px-3 py-2 hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-muted-foreground">{product.stock} available</span>
            </div>
          </div>

          {/* Purchase Buttons */}
          <div className="flex gap-3 mb-6">
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              size="lg"
              className="flex-1 bg-primary hover:bg-blue-700 transition-colors"
            >
              {addedToCart ? "Added to Cart ✓" : "Add to Cart"}
            </Button>
            <Button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              size="lg"
              className="flex-1 bg-secondary hover:bg-orange-600 text-white transition-colors"
            >
              Buy Now
            </Button>
          </div>

          {/* Delivery Info */}
          <div className="space-y-3">
            <div className="flex gap-3 p-4 bg-muted rounded-lg">
              <Truck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-foreground">Free Shipping</h4>
                <p className="text-sm text-muted-foreground">On orders above ₹500</p>
              </div>
            </div>
            <div className="flex gap-3 p-4 bg-muted rounded-lg">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-foreground">1 Year Warranty</h4>
                <p className="text-sm text-muted-foreground">On applicable products</p>
              </div>
            </div>
            <div className="flex gap-3 p-4 bg-muted rounded-lg">
              <RotateCcw className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-foreground">30 Day Returns</h4>
                <p className="text-sm text-muted-foreground">Easy and hassle-free</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Details, Specs, Reviews */}
      <div className="mt-12">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="prose prose-sm max-w-none">
              <p className="text-foreground mb-4">{product.description}</p>
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="mt-6">
            {product.specifications && Object.keys(product.specifications).length > 0 ? (
              <div className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-border">
                    <span className="font-semibold text-foreground">{key}</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No specifications available</p>
            )}
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="text-center py-8">
              <h3 className="text-lg font-semibold text-foreground mb-2">Customer Reviews</h3>
              <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
