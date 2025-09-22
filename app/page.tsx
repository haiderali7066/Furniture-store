import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCategories } from "@/components/featured-categories"
import { SpecialOffers } from "@/components/special-offers"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { TopSellingProducts } from "@/components/top-selling-products"
import { VideoSection } from "@/components/video-section"
import { ClientReviews } from "@/components/client-reviews"
import { OurLocations } from "@/components/our-locations"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <SpecialOffers />
      <FeaturedCategories />
      <VideoSection />
      <TopSellingProducts />
      <ClientReviews />
      <OurLocations />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
