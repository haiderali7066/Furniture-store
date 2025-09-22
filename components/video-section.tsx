"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Play, Pause } from "lucide-react"

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <section className="py-16 w-full bg-secondary-foreground">
      <div className=" bg-primary-foreground">
        {/* <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Experience Our Showroom</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take a virtual tour of our premium furniture collection and see the quality craftsmanship up close
          </p>
        </div> */}

        <div className="w-full max-w-none">
          <div className="relative aspect-video  overflow-hidden bg-muted">
            {/* Video placeholder with play button */}
            {/* <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center">
                <Button
                  size="lg"
                  className="rounded-full w-20 h-20 bg-background/90 hover:bg-background text-primary hover:text-primary/80 shadow-lg"
                  onClick={togglePlay}
                >
                  {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                </Button>
                <p className="text-foreground mt-4 font-medium">Watch Our Showroom Tour</p>
              </div>
            </div> */}

            {/* Background image for video thumbnail */}
            {/* <div
              className="absolute inset-0 bg-cover bg-center bg-secondary-foreground"
              style={{
                backgroundImage:
                  "url(/elegant-furniture-showroom-interior-design.jpg)",
              }}
            /> */}
            <div className="absolute inset-0 bg-secondary-foreground overflow-hidden">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/video/v1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 bg-secondary-foreground">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">Premium Products</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">15+</div>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">10,000+</div>
                <p className="text-muted-foreground">Happy Customers</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
