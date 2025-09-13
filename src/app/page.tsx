import { Hero, Navigation, WhatWeOfferSection, PropertiesSection, AboutSection, ContactSection, Footer } from '@/components'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <WhatWeOfferSection />
      <PropertiesSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}