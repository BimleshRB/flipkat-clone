// Product listing page with search and filtering

"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { MOCK_CATEGORIES, generateMockProducts } from "@/lib/mock-data"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { FilterX, Menu, X } from "lucide-react"
import type { FilterOptions } from "@/lib/types"
import { useCart } from "@/hooks/useCart"

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const { addToCart } = useCart()

  // Generate mock products
  const allProducts = useMemo(() => generateMockProducts(100), [])

  // Filter state
  const [filters, setFilters] = useState<FilterOptions>({
    category: searchParams.get("category") ? decodeURIComponent(searchParams.get("category")!) : undefined,
    search: searchParams.get("search") || undefined,
    priceRange: [0, 100000],
    inStock: true,
    sortBy: "relevance",
  })

  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [selectedRatings, setSelectedRatings] = useState<number[]>([])

  // Handle mobile filter toggle
  useEffect(() => {
    if (window.innerWidth >= 768) {
      setShowMobileFilters(false)
    }
  }, [])

  // Apply filters
  const filteredProducts = useMemo(() => {
    let result = [...allProducts]

    // Search filter
    if (filters.search) {
      const query = filters.search.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query))
    }

    // Category filter - only apply if explicitly set
    if (filters.category) {
      result = result.filter((p) => p.category === filters.category)
    }

    // Price filter
    if (filters.priceRange) {
      result = result.filter((p) => p.price >= filters.priceRange![0] && p.price <= filters.priceRange![1])
    }

    // Rating filter
    if (selectedRatings.length > 0) {
      result = result.filter((p) => selectedRatings.some((r) => p.rating >= r))
    }

    // Stock filter
    if (filters.inStock) {
      result = result.filter((p) => p.stock > 0)
    }

    // Sort
    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        break
      default:
        break
    }

    return result
  }, [allProducts, filters, selectedRatings])

  const handleAddToCart = (productId: string) => {
    const product = allProducts.find((p) => p.id === productId)
    if (product) {
      addToCart(productId, 1, product.price)
    }
  }

  const handleCategoryChange = (categoryName: string, checked: boolean) => {
    if (checked) {
      setFilters({ ...filters, category: categoryName })
      setShowMobileFilters(false)
    } else {
      setFilters({ ...filters, category: undefined })
    }
  }

  return (
    <div className="container-lg py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">Products</h1>
          <p className="text-muted-foreground">
            Showing {filteredProducts.length} of {allProducts.length} products
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <Button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          variant="outline"
          size="sm"
          className="md:hidden"
        >
          {showMobileFilters ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div
          className={`md:col-span-1 ${showMobileFilters ? "block" : "hidden md:block"} space-y-6 bg-muted p-4 rounded-lg h-fit md:h-auto md:bg-transparent md:p-0`}
        >
          {/* Search */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Search</h3>
            <Input
              type="text"
              placeholder="Search products..."
              value={filters.search || ""}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full"
            />
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Category</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                <Checkbox
                  checked={!filters.category}
                  onCheckedChange={() => setFilters({ ...filters, category: undefined })}
                />
                <span className="text-sm">All Categories</span>
              </label>
              {MOCK_CATEGORIES.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors"
                >
                  <Checkbox
                    checked={filters.category === category.name}
                    onCheckedChange={(checked) => handleCategoryChange(category.name, !!checked)}
                  />
                  <span className="text-sm">{category.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Price Range</h3>
            <div className="space-y-3">
              <Slider
                value={filters.priceRange || [0, 100000]}
                onValueChange={(value) => setFilters({ ...filters, priceRange: [value[0], value[1]] })}
                min={0}
                max={100000}
                step={1000}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>₹{(filters.priceRange?.[0] || 0).toLocaleString("en-IN")}</span>
                <span>₹{(filters.priceRange?.[1] || 100000).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          {/* Rating Filter */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Rating</h3>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <label
                  key={rating}
                  className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors"
                >
                  <Checkbox
                    checked={selectedRatings.includes(rating)}
                    onChange={(checked) => {
                      if (checked) {
                        setSelectedRatings([...selectedRatings, rating])
                      } else {
                        setSelectedRatings(selectedRatings.filter((r) => r !== rating))
                      }
                    }}
                  />
                  <span className="text-sm">
                    {rating} Star {rating > 1 ? "& up" : ""}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Stock Filter */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
              <Checkbox
                checked={filters.inStock}
                onChange={(checked) => setFilters({ ...filters, inStock: checked })}
              />
              <span className="text-sm font-medium">In Stock Only</span>
            </label>
          </div>

          {/* Clear Filters */}
          {(filters.category || filters.search || selectedRatings.length > 0) && (
            <Button
              onClick={() => {
                setFilters({
                  category: undefined,
                  search: undefined,
                  priceRange: [0, 100000],
                  inStock: true,
                  sortBy: "relevance",
                })
                setSelectedRatings([])
              }}
              variant="outline"
              size="sm"
              className="w-full"
            >
              <FilterX className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          )}
        </div>

        {/* Products Grid */}
        <div className="md:col-span-3">
          {/* Sorting */}
          <div className="flex items-center justify-end mb-6">
            <Select
              value={filters.sortBy || "relevance"}
              onValueChange={(value) => setFilters({ ...filters, sortBy: value as FilterOptions["sortBy"] })}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Rating: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or search terms</p>
              <Button
                onClick={() => {
                  setFilters({
                    category: undefined,
                    search: undefined,
                    priceRange: [0, 100000],
                    inStock: true,
                    sortBy: "relevance",
                  })
                  setSelectedRatings([])
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
