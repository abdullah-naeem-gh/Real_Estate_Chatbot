import { PropertiesListing, Navigation, Footer } from '@/components'

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <PropertiesListing />
      <Footer />
    </main>
  )
}
