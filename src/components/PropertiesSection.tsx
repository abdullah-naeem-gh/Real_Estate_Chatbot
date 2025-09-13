'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const properties = [
  {
    id: 'billionaire-mansion',
    title: 'Billionaire Mansion',
    location: 'Beverly Hills, CA',
    price: '$85,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 12,
    bathrooms: 18,
    sqft: '25,000',
    featured: true
  },
  {
    id: 'the-one',
    title: 'The One',
    location: 'Bel Air, CA',
    price: '$295,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 21,
    bathrooms: 42,
    sqft: '105,000',
    featured: true
  },
  {
    id: 'palazzo-di-amore',
    title: 'Palazzo di Amore',
    location: 'Beverly Hills, CA',
    price: '$195,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 15,
    bathrooms: 25,
    sqft: '35,000',
    featured: false
  },
  {
    id: 'the-beverly-house',
    title: 'The Beverly House',
    location: 'Beverly Hills, CA',
    price: '$165,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 14,
    bathrooms: 22,
    sqft: '30,000',
    featured: false
  },
  {
    id: 'the-manor',
    title: 'The Manor',
    location: 'Holmby Hills, CA',
    price: '$150,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 13,
    bathrooms: 20,
    sqft: '28,000',
    featured: false
  },
  {
    id: 'the-penthouse-at-central-park-tower',
    title: 'The Penthouse at Central Park Tower',
    location: 'New York, NY',
    price: '$250,000,000',
    image: 'https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg',
    bedrooms: 8,
    bathrooms: 12,
    sqft: '17,000',
    featured: true
  }
]

export function PropertiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of the world&apos;s most exclusive and luxurious properties
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Link href={`/properties/${property.id}`}>
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {property.featured && (
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-gray-900 font-semibold">{property.price}</span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-gray-600 mb-4 flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      {property.location}
                    </p>
                    
                    <div className="flex justify-between text-sm text-gray-500">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                        {property.bedrooms} beds
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                        {property.bathrooms} baths
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                        {property.sqft} sqft
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/properties">
            <motion.button 
              className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Properties
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
