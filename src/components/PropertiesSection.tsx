'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Bed, Bath, Square } from 'lucide-react'

const properties = [
  {
    id: 'the-one',
    title: 'The One',
    location: 'Bel Air, LA',
    price: '$ 690,000',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    bedrooms: 6,
    bathrooms: 4,
    sqft: '2,780',
    status: 'For Investment'
  },
  {
    id: 'billionaire-mansion',
    title: 'Billionaire Mansion',
    location: 'Bel Air, LA',
    price: '$ 500,000',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    bedrooms: 5,
    bathrooms: 3,
    sqft: '3,800',
    status: 'For Sell'
  },
  {
    id: 'the-beverly-house',
    title: 'The Beverly House',
    location: 'Beverly Hills, CA',
    price: '$ 290,000',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    bedrooms: 3,
    bathrooms: 2,
    sqft: '1,500',
    status: 'For Rent'
  },
  {
    id: 'palazzo-di-amore',
    title: 'Palazzo di Amore',
    location: 'Beverly Hills, CA',
    price: '$ 490,000',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    bedrooms: 4,
    bathrooms: 2,
    sqft: '2,100',
    status: 'For Rent'
  },
  {
    id: 'the-manor',
    title: 'The Manor',
    location: 'Holmby Hills, LA',
    price: '$ 482,000',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    bedrooms: 7,
    bathrooms: 5,
    sqft: '3,100',
    status: 'For Investment'
  },
  {
    id: 'the-penthouse-at-central-park-tower',
    title: 'The Penthouse at Central Park Tower',
    location: 'Upper East Side, NY',
    price: '$ 298,000',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    bedrooms: 2,
    bathrooms: 2,
    sqft: '2,200',
    status: 'For Sell'
  }
]

export function PropertiesSection() {
  return (
    <section className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-16">
          <motion.div
            className="inline-block bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Featured Properties
          </motion.div>

          <motion.h2
            className="text-4xl font-semibold text-[#2c2c2c] mb-6"
            style={{ fontSize: '36px', fontWeight: 600 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            DISCOVER HOMES TAILORED TO YOUR LIFESTYLE AND NEEDS
          </motion.h2>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Link href={`/properties/${property.id}`}>
                <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-[#2c2c2c] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {property.status}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-[#2c2c2c] mb-4">
                      {property.title}
                    </h3>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Bed className="w-4 h-4 mr-1" />
                        <span>{property.bedrooms} beds</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-4 h-4 mr-1" />
                        <span>{property.bathrooms} baths</span>
                      </div>
                      <div className="flex items-center">
                        <Square className="w-4 h-4 mr-1" />
                        <span>{property.sqft} sq.ft</span>
                      </div>
                    </div>
                    
                    <div className="text-xl font-bold text-[#2c2c2c]">
                      {property.price}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
