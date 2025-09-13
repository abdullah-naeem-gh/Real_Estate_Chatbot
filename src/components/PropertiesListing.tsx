'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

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

const locations = ['All', 'Beverly Hills', 'Bel Air', 'Holmby Hills', 'New York']
const propertyTypes = ['All', 'Mansion', 'Penthouse', 'Villa', 'Estate']

export function PropertiesListing() {
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [selectedType, setSelectedType] = useState('All')
  const [sortBy, setSortBy] = useState('price-high')

  const filteredProperties = properties.filter(property => {
    const locationMatch = selectedLocation === 'All' || property.location.includes(selectedLocation)
    return locationMatch
  })

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'price-high':
        return parseFloat(b.price.replace(/[$,]/g, '')) - parseFloat(a.price.replace(/[$,]/g, ''))
      case 'price-low':
        return parseFloat(a.price.replace(/[$,]/g, '')) - parseFloat(b.price.replace(/[$,]/g, ''))
      case 'bedrooms':
        return b.bedrooms - a.bedrooms
      case 'sqft':
        return parseInt(b.sqft.replace(/,/g, '')) - parseInt(a.sqft.replace(/,/g, ''))
      default:
        return 0
    }
  })

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-gray-900 to-gray-700 flex items-center justify-center">
        <div className="text-center text-white">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Luxury Properties
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover the world&apos;s most exclusive real estate
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex flex-wrap gap-4">
              {/* Location Filter */}
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Location:</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              {/* Property Type Filter */}
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Type:</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {propertyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="price-high">Price: High to Low</option>
                <option value="price-low">Price: Low to High</option>
                <option value="bedrooms">Bedrooms</option>
                <option value="sqft">Square Feet</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              {sortedProperties.length} Properties Found
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProperties.map((property, index) => (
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

          {sortedProperties.length === 0 && (
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Properties Found</h3>
              <p className="text-gray-600 mb-8">Try adjusting your filters to see more properties.</p>
              <button 
                onClick={() => {
                  setSelectedLocation('All')
                  setSelectedType('All')
                }}
                className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}
