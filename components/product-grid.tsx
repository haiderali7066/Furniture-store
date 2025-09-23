"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"

// Sample product data
const products = [
  {
    id: 1,
    name: "Executive Office Chair",
    price: 85000,
    originalPrice: 95000,
    image: "/executive-office-chair-leather-furniture.jpg",
    category: "Office Furniture",
    material: "Leather",
    isOnSale: true,
    rating: 4.8,
    inStock: true,
  },
  {
    id: 2,
    name: "Modern Dining Table",
    price: 120000,
    image: "/modern-dining-table-wooden-furniture-set.jpg",
    category: "Tables",
    material: "Wood",
    isOnSale: false,
    rating: 4.9,
    inStock: true,
  },
  {
    id: 3,
    name: "Luxury Sofa Set",
    price: 180000,
    image: "/luxury-sofa-set-living-room-furniture.jpg",
    category: "Sofas",
    material: "Fabric",
    isOnSale: false,
    rating: 4.7,
    inStock: true,
  },
  {
    id: 4,
    name: "Wooden Bed Frame",
    price: 95000,
    originalPrice: 110000,
    image: "/wooden-bed-frame-bedroom-furniture.jpg",
    category: "Beds",
    material: "Wood",
    isOnSale: true,
    rating: 4.6,
    inStock: true,
  },
  {
    id: 5,
    name: "Accent Chair",
    price: 45000,
    image: "/accent-chair-modern-furniture-piece.jpg",
    category: "Chairs",
    material: "Fabric",
    isOnSale: false,
    rating: 4.5,
    inStock: true,
  },
  {
    id: 6,
    name: "Coffee Table",
    price: 35000,
    image: "/coffee-table-living-room-furniture.jpg",
    category: "Tables",
    material: "Wood",
    isOnSale: false,
    rating: 4.4,
    inStock: true,
  },
  {
    id: 7,
    name: "Bookshelf Unit",
    price: 65000,
    image: "/bookshelf-storage-furniture-unit.jpg",
    category: "Storage",
    material: "Wood",
    isOnSale: false,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 8,
    name: "Desk Lamp",
    price: 15000,
    originalPrice: 18000,
    image: "/desk-lamp-modern-lighting-furniture.jpg",
    category: "Lighting",
    material: "Metal",
    isOnSale: true,
    rating: 4.2,
    inStock: true,
  },
]



export function ProductGrid() {
  const [sortBy, setSortBy] = useState("featured")
  const [favorites, setFavorites] = useState<number[]>([])
  const { dispatch } = useCart()

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const handleAddToCart = (product: (typeof products)[0]) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        inStock: product.inStock,
      },
    })

    // Show success feedback
    alert(`Added ${product.name} to cart!`)
  }

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "name":
        return a.name.localeCompare(b.name)
      case "rating":
        return b.rating - a.rating
      default:
        return 0
    }
  })

  return (
    <div>
      {/* Sort and Results Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <p className="text-muted-foreground">Showing {products.length} products</p>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="name">Name: A to Z</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedProducts.map((product) => (
          <Card
            key={product.id}
            className="group hover:shadow-md transition-shadow duration-300 overflow-hidden bg-white shadow-sm"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product.isOnSale && <Badge className="absolute top-3 left-3 bg-black/80 text-white">Sale</Badge>}
              <Button
                variant="ghost"
                size="icon"
                className={`absolute top-3 right-3 bg-white/80 hover:bg-white ${
                  favorites.includes(product.id) ? "text-gray-800" : "text-gray-600"
                }`}
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-current" : ""}`} />
              </Button>
            </div>

            <CardContent className="p-4">
              <div className="mb-2">
                <Badge variant="outline" className="text-xs border-gray-200 text-gray-600">
                  {product.category}
                </Badge>
              </div>

              <Link href={`/products/${product.id}`}>
                <h3 className="font-semibold text-lg mb-2 hover:text-gray-800 transition-colors cursor-pointer text-balance">
                  {product.name}
                </h3>
              </Link>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-sm ${i < Math.floor(product.rating) ? "text-gray-800" : "text-gray-300"}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">({product.rating})</span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-black">Rs. {product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      Rs. {product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              <Button className="w-full" size="sm" onClick={() => handleAddToCart(product)}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-12">
        <Button variant="outline" size="lg">
          Load More Products
        </Button>
      </div>
    </div>
  )
}
