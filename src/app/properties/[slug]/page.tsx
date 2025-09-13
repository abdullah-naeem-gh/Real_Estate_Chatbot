import { PropertyDetails, Navigation, Footer } from '@/components'
import { notFound } from 'next/navigation'

// Property data - in a real app, this would come from a CMS or database
const properties = {
  'billionaire-mansion': {
    id: 'billionaire-mansion',
    title: 'Billionaire Mansion',
    location: 'Beverly Hills, CA',
    price: '$85,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 12,
    bathrooms: 18,
    sqft: '25,000',
    yearBuilt: 2018,
    description: 'This magnificent Beverly Hills mansion represents the pinnacle of luxury living. With over 25,000 square feet of living space, this estate offers unparalleled elegance and sophistication.',
    features: [
      'Private tennis court',
      'Olympic-sized swimming pool',
      'Home theater with 20 seats',
      'Wine cellar with 2,000+ bottles',
      'Private gym and spa',
      'Guest house with 4 bedrooms',
      'Panoramic city views',
      'Smart home automation',
      'Gated community security',
      'Landscaped gardens'
    ],
    images: [
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg'
    ]
  },
  'the-one': {
    id: 'the-one',
    title: 'The One',
    location: 'Bel Air, CA',
    price: '$295,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 21,
    bathrooms: 42,
    sqft: '105,000',
    yearBuilt: 2021,
    description: 'The most expensive home in America, "The One" is a modern architectural masterpiece that redefines luxury living. This 105,000 square foot estate sits on 3.8 acres of prime Bel Air real estate.',
    features: [
      'Private nightclub',
      '4-lane bowling alley',
      '50-seat movie theater',
      '5,000 sq ft master suite',
      'Indoor and outdoor pools',
      'Tennis court with stadium seating',
      '4,000 sq ft garage',
      'Beauty salon and spa',
      'Library with 2-story ceiling',
      'Panoramic ocean and city views'
    ],
    images: [
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg'
    ]
  },
  'palazzo-di-amore': {
    id: 'palazzo-di-amore',
    title: 'Palazzo di Amore',
    location: 'Beverly Hills, CA',
    price: '$195,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 15,
    bathrooms: 25,
    sqft: '35,000',
    yearBuilt: 2010,
    description: 'Inspired by Italian Renaissance architecture, Palazzo di Amore offers a unique blend of European elegance and California luxury. This 35,000 square foot estate features stunning architectural details and world-class amenities.',
    features: [
      'Italian marble throughout',
      'Private vineyard',
      'Outdoor amphitheater',
      'Indoor/outdoor living spaces',
      'Professional kitchen',
      'Wine tasting room',
      'Art gallery',
      'Private chapel',
      'Guest quarters',
      'Mature landscaping'
    ],
    images: [
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg'
    ]
  },
  'the-beverly-house': {
    id: 'the-beverly-house',
    title: 'The Beverly House',
    location: 'Beverly Hills, CA',
    price: '$165,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 14,
    bathrooms: 22,
    sqft: '30,000',
    yearBuilt: 2015,
    description: 'The Beverly House is a contemporary masterpiece that seamlessly blends modern design with timeless elegance. This 30,000 square foot estate offers the ultimate in luxury living with breathtaking views of the city.',
    features: [
      'Floor-to-ceiling windows',
      'Rooftop infinity pool',
      'Private elevator',
      'Home automation system',
      'Chef\'s kitchen',
      'Wine cellar',
      'Home office',
      'Guest suites',
      'Private garden',
      '3-car garage'
    ],
    images: [
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg'
    ]
  },
  'the-manor': {
    id: 'the-manor',
    title: 'The Manor',
    location: 'Holmby Hills, CA',
    price: '$150,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 13,
    bathrooms: 20,
    sqft: '28,000',
    yearBuilt: 2012,
    description: 'The Manor is a grand estate that embodies the essence of luxury living. With 28,000 square feet of meticulously designed space, this property offers an unparalleled lifestyle in one of Los Angeles\' most prestigious neighborhoods.',
    features: [
      'Grand entrance hall',
      'Formal dining room',
      'Library with fireplace',
      'Master suite with balcony',
      'Guest wing',
      'Pool and spa',
      'Tennis court',
      'Formal gardens',
      'Staff quarters',
      'Security system'
    ],
    images: [
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg'
    ]
  },
  'the-penthouse-at-central-park-tower': {
    id: 'the-penthouse-at-central-park-tower',
    title: 'The Penthouse at Central Park Tower',
    location: 'New York, NY',
    price: '$250,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 8,
    bathrooms: 12,
    sqft: '17,000',
    yearBuilt: 2020,
    description: 'Perched atop the world\'s tallest residential building, this penthouse offers breathtaking 360-degree views of Manhattan and beyond. This 17,000 square foot residence represents the pinnacle of New York luxury living.',
    features: [
      '360-degree city views',
      'Private elevator entrance',
      'Outdoor terrace',
      'Wine cellar',
      'Home theater',
      'Gourmet kitchen',
      'Master suite with dressing room',
      'Guest bedrooms',
      'Home office',
      'Concierge services'
    ],
    images: [
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
      'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg'
    ]
  }
}

interface PropertyPageProps {
  params: {
    slug: string
  }
}

export default function PropertyPage({ params }: PropertyPageProps) {
  const property = properties[params.slug as keyof typeof properties]

  if (!property) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <PropertyDetails property={property} />
      <Footer />
    </main>
  )
}

export async function generateStaticParams() {
  return Object.keys(properties).map((slug) => ({
    slug,
  }))
}
