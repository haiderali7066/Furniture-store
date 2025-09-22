import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { CartContent } from "@/components/cart-content"

export default function CartPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <CartContent />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
