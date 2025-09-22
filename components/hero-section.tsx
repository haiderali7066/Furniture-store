import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/elegant-modern-living-room-with-premium-furniture-.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-white max-w-4xl mx-auto px-4 text-left">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Be Inspired</h1>
        <p className="text-lg md:text-xl mb-8 text-balance opacity-90">
          Discover premium furniture that transforms your space into a sanctuary of comfort and style
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-start">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 rounded-full font-light py-6">
            <Link href="/shop">Shop Now</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-foreground bg-transparent rounded-full font-light py-6 opacity-100"
          >
            <Link href="/categories">Browse Categories</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
