import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ProductDetails } from "@/components/product-details"
import { RelatedProducts } from "@/components/related-products"
import { notFound } from "next/navigation"

// Sample product data - in a real app, this would come from a database
const products = [
  {
    id: 1,
    name: "Executive Office Chair",
    price: 85000,
    originalPrice: 95000,
    images: [
      "/executive-office-chair-leather-furniture.jpg",
      "/executive-chair-side-view-office-furniture.jpg",
      "/executive-chair-back-view-office-furniture.jpg",
      "/executive-chair-detail-view-office-furniture.jpg",
    ],
    category: "Office Furniture",
    material: "Premium Leather",
    dimensions: "65cm W x 70cm D x 120cm H",
    weight: "25kg",
    color: "Black",
    inStock: true,
    stockCount: 15,
    isOnSale: true,
    rating: 4.8,
    reviewCount: 124,
    description:
      "Experience ultimate comfort and sophistication with our Executive Office Chair. Crafted from premium leather with ergonomic design, this chair provides exceptional support for long working hours. Features adjustable height, lumbar support, and smooth-rolling casters.",
    features: [
      "Premium leather upholstery",
      "Ergonomic lumbar support",
      "360-degree swivel",
      "Adjustable height mechanism",
      "Smooth-rolling casters",
      "High-density foam padding",
      "Sturdy metal base",
      "Weight capacity: 150kg",
    ],
    specifications: {
      Brand: "Furniture Cottages",
      Material: "Premium Leather & Steel",
      Color: "Black",
      Dimensions: "65cm W x 70cm D x 120cm H",
      Weight: "25kg",
      "Assembly Required": "Yes",
      Warranty: "2 Years",
    },
  },
  {
    id: 2,
    name: "Modern Dining Table",
    price: 120000,
    images: [
      "/modern-dining-table-wooden-furniture-set.jpg",
      "/dining-table-top-view-wooden-furniture.jpg",
      "/dining-table-side-view-wooden-furniture.jpg",
      "/dining-table-detail-view-wooden-furniture.jpg",
    ],
    category: "Tables",
    material: "Solid Oak Wood",
    dimensions: "180cm L x 90cm W x 75cm H",
    weight: "45kg",
    color: "Natural Oak",
    inStock: true,
    stockCount: 8,
    isOnSale: false,
    rating: 4.9,
    reviewCount: 89,
    description:
      "Elevate your dining experience with our Modern Dining Table. Crafted from solid oak wood with a natural finish, this table combines durability with timeless elegance. Perfect for family gatherings and dinner parties.",
    features: [
      "Solid oak wood construction",
      "Natural wood grain finish",
      "Seats up to 6 people comfortably",
      "Scratch-resistant surface",
      "Easy to clean and maintain",
      "Sturdy pedestal base",
      "Sustainable wood sourcing",
      "Handcrafted details",
    ],
    specifications: {
      Brand: "Furniture Cottages",
      Material: "Solid Oak Wood",
      Color: "Natural Oak",
      Dimensions: "180cm L x 90cm W x 75cm H",
      Weight: "45kg",
      "Seating Capacity": "6 People",
      "Assembly Required": "Minimal",
      Warranty: "5 Years",
    },
  },
]

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === Number.parseInt(params.id))

  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <ProductDetails product={product} />
      <RelatedProducts currentProductId={product.id} />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }))
}
