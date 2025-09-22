"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock, Navigation } from "lucide-react"

const locations = [
  {
    id: 1,
    name: "Karachi Showroom",
    address: "Plot 123, Gulshan-e-Iqbal, Block 13-A, Karachi",
    phone: "+92 21 1234 5678",
    hours: "Mon-Sat: 10:00 AM - 9:00 PM, Sun: 12:00 PM - 8:00 PM",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.2!2d67.0822!3d24.9056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU0JzIwLjIiTiA2N8KwMDQnNTUuOSJF!5e0!3m2!1sen!2s!4v1234567890",
  },
  {
    id: 2,
    name: "Lahore Showroom",
    address: "Main Boulevard, Gulberg III, Lahore",
    phone: "+92 42 9876 5432",
    hours: "Mon-Sat: 10:00 AM - 9:00 PM, Sun: 12:00 PM - 8:00 PM",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.5!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEzLjQiTiA3NMKwMjEnMzEuMyJF!5e0!3m2!1sen!2s!4v1234567890",
  },
]

export function OurLocations() {
  return (
    <section className="py-16 bg-secondary-foreground">
      <div className="container mx-auto px-4 bg-secondary-foreground">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Visit Our Showrooms</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience our premium furniture collection in person at our conveniently located showrooms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {locations.map((location) => (
            <Card key={location.id} className="overflow-hidden border-0 shadow-sm bg-transparent">
              <div className="aspect-video">
                <iframe
                  src={location.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${location.name} Location`}
                />
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">{location.name}</h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{location.address}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                    <a
                      href={`tel:${location.phone}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {location.phone}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm">{location.hours}</p>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      window.open(`https://maps.google.com/?q=${encodeURIComponent(location.address)}`, "_blank")
                    }
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button size="sm" onClick={() => window.open(`tel:${location.phone}`)}>
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-muted-foreground mb-4">Can't visit our showrooms? No problem!</p>
          <Button size="lg" variant="outline">
            Schedule Home Visit
          </Button>
        </div>
      </div>
    </section>
  )
}
