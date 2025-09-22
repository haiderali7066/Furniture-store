import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"

export default function ShopPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Page Header */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Furniture Collection</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Discover premium furniture pieces crafted with attention to detail and designed to elevate your living
              spaces
            </p>
          </div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-12 bg-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-1/4">
              <ProductFilters />
            </aside>

            {/* Products Grid */}
            <main className="lg:w-3/4">
              <ProductGrid />
            </main>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
