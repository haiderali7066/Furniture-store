import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const categories = [
  {
    name: "Chairs",
    image: "/modern-elegant-chair-furniture-showroom.jpg",
    description: "Comfortable seating for every space",
  },
  {
    name: "Tables",
    image: "/premium-dining-table-wooden-furniture.jpg",
    description: "Dining and coffee tables that bring people together",
  },
  {
    name: "Sofas",
    image: "/luxury-sofa-living-room-furniture.jpg",
    description: "Luxurious comfort for your living room",
  },
  {
    name: "Beds",
    image: "/elegant-bedroom-furniture-bed-frame.jpg",
    description: "Rest in style with our premium bed collection",
  },
  {
    name: "Office Furniture",
    image: "/modern-office-desk-chair-workspace-furniture.jpg",
    description: "Professional furniture for productive workspaces",
  },
]

export function FeaturedCategories() {
  return (
    <section className="py-16 bg-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Categories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore our carefully curated collection of premium furniture designed to elevate your living spaces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {categories.map((category, index) => (
            <Card key={category.name} className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden bg-secondary-foreground shadow-md">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                <p className="text-muted-foreground mb-4 text-balance">{category.description}</p>
                <Button asChild variant="outline" className="w-full bg-transparent rounded-full">
                  <Link href={`/categories/${category.name.toLowerCase().replace(" ", "-")}`}>View Collection</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button className="py-6 rounded-full bg-secondary" asChild size="lg">
            <Link href="/shop">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
