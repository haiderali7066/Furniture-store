"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

const topSellingProducts = [
  {
    id: 1,
    name: "Executive Leather Chair",
    price: 45000,
    originalPrice: 55000,
    image: "/executive-office-chair-leather-furniture.jpg",
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Modern Dining Table",
    price: 85000,
    originalPrice: 95000,
    image: "/modern-dining-table-wooden-furniture-set.jpg",
    rating: 4.9,
    reviews: 89,
    badge: "Top Rated",
  },
  {
    id: 3,
    name: "Luxury Sofa Set",
    price: 125000,
    originalPrice: 145000,
    image: "/luxury-sofa-set-living-room-furniture.jpg",
    rating: 4.7,
    reviews: 156,
    badge: "Premium",
  },
  {
    id: 4,
    name: "Wooden Bed Frame",
    price: 65000,
    originalPrice: 75000,
    image: "/wooden-bed-frame-bedroom-furniture.jpg",
    rating: 4.6,
    reviews: 98,
    badge: "Popular",
  },
]

export function TopSellingProducts() {
  const { addToCart } = useCart()
  const [favorites, setFavorites] = useState<number[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const handleAddToCart = (product: (typeof topSellingProducts)[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
  }

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.children[0]?.clientWidth || 0
      const gap = 24 // gap-6 = 24px
      carouselRef.current.scrollTo({
        left: index * (cardWidth + gap),
        behavior: "smooth",
      })
      setCurrentIndex(index)
    }
  }

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % topSellingProducts.length
    scrollToIndex(nextIndex)
  }

  const prevSlide = () => {
    const prevIndex = currentIndex === 0 ? topSellingProducts.length - 1 : currentIndex - 1
    scrollToIndex(prevIndex)
  }

  return (
    <section className="py-16 bg-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Top Selling Products</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our most popular furniture pieces loved by customers across Pakistan
          </p>
        </div>

        <div className="relative">
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {topSellingProducts.map((product) => (
              <Card
                key={product.id}
                className="group hover:shadow-md transition-all duration-300 flex-none w-80 snap-start bg-white shadow-sm"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={300}
                      height={250}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-black/80 text-white">{product.badge}</Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                      onClick={() => toggleFavorite(product.id)}
                    >
                      <Heart
                        className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-gray-800 text-gray-800" : "text-gray-600"}`}
                      />
                    </Button>
                  </div>

                  <div className="p-4">
                    <Link href={`/products/${product.id}`}>
                      <h3 className="font-semibold text-foreground mb-2 hover:text-gray-800 transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-1 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) ? "fill-gray-800 text-gray-800" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg font-bold text-black">Rs. {product.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground line-through">
                        Rs. {product.originalPrice.toLocaleString()}
                      </span>
                    </div>

                    <Button className="w-full" onClick={() => handleAddToCart(product)}>
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background/80 hover:bg-background shadow-lg"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background/80 hover:bg-background shadow-lg"
            onClick={nextSlide}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {topSellingProducts.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-gray-800" : "bg-gray-300"
                }`}
                onClick={() => scrollToIndex(index)}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg" asChild>
            <Link href="/shop">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
