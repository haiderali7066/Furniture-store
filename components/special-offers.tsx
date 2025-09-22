import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const offers = [
  {
    title: "New Collection Launch",
    description: "Get 20% off on our latest modern furniture collection",
    discount: "20% OFF",
    image: "/modern-furniture-collection-showroom-display.jpg",
    cta: "Shop New Collection",
  },
  {
    title: "Office Furniture Sale",
    description: "Transform your workspace with premium office furniture",
    discount: "15% OFF",
    image: "/professional-office-furniture-workspace-setup.jpg",
    cta: "Shop Office Furniture",
  },
]

export function SpecialOffers() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Special Offers</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Don't miss out on these limited-time deals on premium furniture
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {offers.map((offer, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow duration-300 bg-secondary-foreground shadow-md">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden">
                  <img
                    src={offer.image || "/placeholder.svg"}
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="md:w-1/2 p-6 flex flex-col justify-center">
                  <Badge className="w-fit mb-3 bg-accent text-accent-foreground">{offer.discount}</Badge>
                  <h3 className="text-2xl font-bold mb-3 text-balance">{offer.title}</h3>
                  <p className="text-muted-foreground mb-6 text-balance">{offer.description}</p>
                  <Button asChild className="w-fit rounded-full">
                    <Link href="/shop">{offer.cta}</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
