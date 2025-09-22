"use client"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Ahmed Hassan",
    location: "Karachi",
    rating: 5,
    review:
      "Exceptional quality furniture! The executive chair I bought is incredibly comfortable and looks premium. The delivery was prompt and the customer service was outstanding.",
    avatar: "/professional-man-avatar.png",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Fatima Khan",
    location: "Lahore",
    rating: 5,
    review:
      "I'm absolutely in love with my new dining set! The craftsmanship is superb and it perfectly matches my home decor. Highly recommend Furniture Cottages!",
    avatar: "/professional-woman-avatar.png",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Muhammad Ali",
    location: "Islamabad",
    rating: 5,
    review:
      "Best furniture shopping experience ever! The team helped me choose the perfect sofa set for my living room. Quality is top-notch and prices are reasonable.",
    avatar: "/businessman-avatar.png",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    location: "Faisalabad",
    rating: 5,
    review:
      "The bedroom furniture I ordered exceeded my expectations. Beautiful design, excellent quality, and the installation team was very professional. Thank you!",
    avatar: "/placeholder-lcgh3.png",
    date: "1 week ago",
  },
]

export function ClientReviews() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.children[0]?.clientWidth || 0
      const gap = 24 // gap-6 = 24px
      carouselRef.current.scrollTo({
        left: index * (cardWidth + gap),
        behavior: "smooth",
      })
      setCurrentIndex(index)
    }
  }

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % reviews.length
    scrollToIndex(nextIndex)
  }

  const prevSlide = () => {
    const prevIndex = currentIndex === 0 ? reviews.length - 1 : currentIndex - 1
    scrollToIndex(prevIndex)
  }

  return (
    <section className="py-16 bg-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about their experience
          </p>
        </div>

        <div className="relative">
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {reviews.map((review) => (
              <Card
                key={review.id}
                className="hover:shadow-lg transition-shadow duration-300 border-border/50 flex-none w-80 snap-start"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="relative mb-4">
                    <Quote className="h-6 w-6 text-primary/20 absolute -top-2 -left-1" />
                    <p className="text-muted-foreground text-sm leading-relaxed pl-4">{review.review}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {review.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{review.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {review.location} • {review.date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background/80 hover:bg-background shadow-lg"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background/80 hover:bg-background shadow-lg"
            onClick={nextSlide}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                onClick={() => scrollToIndex(index)}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-semibold">4.9/5</span>
            <span>based on 500+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  )
}
