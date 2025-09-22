import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"
import Link from "next/link"

// Sample related products data
const relatedProducts = [
  {
    id: 3,
    name: "Luxury Sofa Set",
    price: 180000,
    image: "/luxury-sofa-set-living-room-furniture.jpg",
    category: "Sofas",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Wooden Bed Frame",
    price: 95000,
    originalPrice: 110000,
    image: "/wooden-bed-frame-bedroom-furniture.jpg",
    category: "Beds",
    rating: 4.6,
    isOnSale: true,
  },
  {
    id: 5,
    name: "Accent Chair",
    price: 45000,
    image: "/accent-chair-modern-furniture-piece.jpg",
    category: "Chairs",
    rating: 4.5,
  },
  {
    id: 6,
    name: "Coffee Table",
    price: 35000,
    image: "/coffee-table-living-room-furniture.jpg",
    category: "Tables",
    rating: 4.4,
  },
]

interface RelatedProductsProps {
  currentProductId: number
}

export function RelatedProducts({ currentProductId }: RelatedProductsProps) {
  const filteredProducts = relatedProducts.filter((product) => product.id !== currentProductId)

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">You Might Also Like</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Discover more premium furniture pieces that complement your style
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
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

                <Button className="w-full" size="sm">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/shop">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
