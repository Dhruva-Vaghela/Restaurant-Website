import Hero from "@/components/Hero"
import FeaturedItems from "@/components/FeaturedItems"
import Newsletter from "@/components/Newsletter"
import AboutSection from "@/components/AboutSection"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedItems />
      <AboutSection />
      <Newsletter />
    </main>
  )
}
