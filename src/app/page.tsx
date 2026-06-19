import { NoeticCanvas } from "@/components/noetic/noetic-canvas"
import { Navbar } from "@/components/layout/navbar"
import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Lore } from "@/components/sections/lore"
import { Testimonials } from "@/components/sections/testimonials"
import { Cta } from "@/components/sections/cta"
import { Footer } from "@/components/layout/footer"

export default function Home() {
  return (
    <>
      <NoeticCanvas />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Lore />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </>
  )
}