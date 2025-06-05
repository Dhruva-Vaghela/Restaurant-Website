import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center bg-gradient-to-r from-primary/10 to-secondary/10 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] bg-cover bg-center opacity-20"></div>
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-fade-in">
          Exquisite Dining Experience
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in-delay">
          Savor the finest cuisine crafted with passion and served with elegance in the heart of the city
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
          <Button asChild size="lg" className="text-lg px-8 py-6">
            <Link href="/menu">View Menu</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
            <Link href="/reservations">Make Reservation</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
