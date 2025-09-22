"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Search, ShoppingCart, Menu, Phone } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export function Navigation() {
  const { state } = useCart()

  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60 bg-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary font-serif">Furniture By Haider</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/shop" className="text-foreground hover:text-primary transition-colors">
              Shop
            </Link>
            <Link href="/categories" className="text-foreground hover:text-primary transition-colors">
              Categories
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {state.itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs">{state.itemCount}</Badge>
                )}
              </Button>
            </Link>

            {/* WhatsApp Contact */}
            <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent border-dashed rounded-full">
              <Phone className="h-4 w-4 mr-2" />
              WhatsApp
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col space-y-4 mt-8">
                  <Link href="/" className="text-foreground hover:text-primary transition-colors">
                    Home
                  </Link>
                  <Link href="/shop" className="text-foreground hover:text-primary transition-colors">
                    Shop
                  </Link>
                  <Link href="/categories" className="text-foreground hover:text-primary transition-colors">
                    Categories
                  </Link>
                  <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                    About
                  </Link>
                  <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                    Contact
                  </Link>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    <Phone className="h-4 w-4 mr-2" />
                    WhatsApp Support
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
