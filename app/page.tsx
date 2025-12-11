"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Umzugsplan from "@/components/umzugsplan"
import Pricing from "@/components/pricing"
import Checklist from "@/components/checklist"
import About from "@/components/about"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <Services />
      <Umzugsplan />
      <Pricing />
      <Checklist />
      <About />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
