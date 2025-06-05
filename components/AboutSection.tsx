import { Clock, MapPin, Phone, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutSection() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">About Bella Vista</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Since 1985, we've been serving exceptional cuisine in an elegant atmosphere. Our commitment to quality
            ingredients and innovative cooking techniques has made us a beloved destination for food enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardContent className="p-6">
              <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Hours</h3>
              <p className="text-sm text-muted-foreground">
                Mon-Thu: 5:00 PM - 10:00 PM
                <br />
                Fri-Sat: 5:00 PM - 11:00 PM
                <br />
                Sun: 4:00 PM - 9:00 PM
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-sm text-muted-foreground">
                123 Gourmet Street
                <br />
                Downtown District
                <br />
                New York, NY 10001
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Reservations</h3>
              <p className="text-sm text-muted-foreground">
                (555) 123-FOOD
                <br />
                reservations@bellavista.com
                <br />
                Book online 24/7
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Awards</h3>
              <p className="text-sm text-muted-foreground">
                Michelin Star 2023
                <br />
                Best Restaurant 2022
                <br />
                Wine Spectator Award
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
