import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const categories = [
  {
    name: "Chairs",
    description: "Comfortable seating solutions for every space",
    image: "/category-chairs-furniture-collection.jpg",
    productCount: 45,
    slug: "chairs",
  },
  {
    name: "Tables",
    description: "Dining, coffee, and side tables for your home",
    image: "/category-tables-furniture-collection.jpg",
    productCount: 32,
    slug: "tables",
  },
  {
    name: "Sofas",
    description: "Luxurious sofas and sectionals for living rooms",
    image: "/category-sofas-furniture-collection.jpg",
    productCount: 28,
    slug: "sofas",
  },
  {
    name: "Beds",
    description: "Premium bed frames and bedroom furniture",
    image: "/category-beds-furniture-collection.jpg",
    productCount: 24,
    slug: "beds",
  },
  {
    name: "Office Furniture",
    description: "Professional furniture for productive workspaces",
    image: "/category-office-furniture-collection.jpg",
    productCount: 38,
    slug: "office-furniture",
  },
  {
    name: "Storage",
    description: "Wardrobes, cabinets, and storage solutions",
    image: "/category-storage-furniture-collection.jpg",
    productCount: 22,
    slug: "storage",
  },
]

export default function CategoriesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Page Header */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Furniture Categories</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Browse our extensive collection organized by furniture type to find exactly what you need
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Card
                key={category.slug}
                className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <p className="text-muted-foreground mb-4 text-balance">{category.description}</p>
                  <p className="text-sm text-muted-foreground mb-4">{category.productCount} products available</p>
                  <Button asChild className="w-full">
                    <Link href={`/categories/${category.slug}`}>Browse {category.name}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
