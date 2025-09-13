'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Leaf, Plane } from 'lucide-react'
import Image from 'next/image'

const services = [
  {
    id: 1,
    title: "Luxury Residences",
    description: "Experience unparalleled elegance in our luxury residences, featuring exquisite design, premium amenities, and prime locations for the most discerning tastes.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    icon: Home,
    color: "from-blue-500 to-purple-600"
  },
  {
    id: 2,
    title: "Eco Green Buildings",
    description: "Discover sustainable living in our eco-friendly properties, designed to minimize environmental impact while offering modern comforts and energy efficiency.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    icon: Leaf,
    color: "from-green-500 to-emerald-600"
  },
  {
    id: 3,
    title: "Unique Vacation Homes",
    description: "Explore our curated collection of unique vacation homes, offering distinctive architecture and exceptional locations for unforgettable stays.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    icon: Plane,
    color: "from-orange-500 to-red-600"
  }
]

export function WhatWeOfferSection() {
  const [activeService, setActiveService] = useState(0)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="mb-16">
          <motion.div
            className="inline-block bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            What We Offer
          </motion.div>

          <motion.h2
            className="text-4xl font-semibold text-[#2c2c2c] mb-6"
            style={{ fontSize: '36px', fontWeight: 600 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            COMPREHENSIVE REAL ESTATE SOLUTIONS
          </motion.h2>

          <motion.p
            className="text-lg text-[#2c2c2c] max-w-3xl"
            style={{ fontSize: '18px', fontWeight: 300 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our comprehensive services encompass luxury property sales, sustainable green building investments, and premium vacation rentals.
          </motion.p>
        </div>

        {/* Interactive Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Service Details */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Service Navigation */}
            <div className="space-y-4">
              {services.map((service, index) => (
                <motion.button
                  key={service.id}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                    activeService === index
                      ? 'bg-gray-900 text-white shadow-lg'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveService(index)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold">
                      {String(service.id).padStart(2, '0')}
                    </span>
                    <span className="font-medium">{service.title.toUpperCase()}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Active Service Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${services[activeService].color}`}>
                    {(() => {
                      const IconComponent = services[activeService].icon;
                      return <IconComponent className="w-6 h-6 text-white" />;
                    })()}
                  </div>
                  <h3
                    className="font-semibold text-[#2c2c2c]"
                    style={{ fontSize: '26px', fontWeight: 600 }}
                  >
                    {services[activeService].title}
                  </h3>
                </div>
                <p
                  className="text-[#2c2c2c] leading-relaxed"
                  style={{ fontSize: '18px', fontWeight: 300 }}
                >
                  {services[activeService].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Side - Interactive Image Cards */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              {/* Main Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={services[activeService].image}
                    alt={services[activeService].title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  
                  {/* Image Overlay */}
                  <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-4xl font-bold text-gray-900 mb-1">
                      {String(services[activeService].id).padStart(2, '0')}
                    </div>
                    <div className="text-lg font-medium text-gray-700">
                      {services[activeService].title}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Hover Cards */}
              <div className="absolute inset-0 pointer-events-none">
                {services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    className={`absolute top-4 ${
                      index === 0 ? 'left-4' : 
                      index === 1 ? 'left-1/2 transform -translate-x-1/2' : 
                      'right-4'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: activeService === index ? 1 : 0.3,
                      scale: activeService === index ? 1 : 0.8
                    }}
                    whileHover={{ 
                      scale: 1.1,
                      opacity: 1
                    }}
                    transition={{ duration: 0.3 }}
                    onHoverStart={() => setActiveService(index)}
                  >
                    <div className={`bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg ${
                      activeService === index ? 'ring-2 ring-blue-500' : ''
                    }`}>
                      <div className="text-sm font-bold text-gray-900">
                        {String(service.id).padStart(2, '0')}
                      </div>
                      <div className="text-xs text-gray-600">
                        {service.title}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
