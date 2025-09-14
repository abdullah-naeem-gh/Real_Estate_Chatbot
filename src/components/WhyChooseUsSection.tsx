'use client'

import { motion } from 'framer-motion'
import { DollarSign, Handshake, Key, TrendingUp, Scale, Settings } from 'lucide-react'

const services = [
  {
    id: 1,
    title: "Property Sales",
    description: "Expertly promoting and selling your property to attract qualified buyers.",
    icon: DollarSign
  },
  {
    id: 2,
    title: "Buyer Representation",
    description: "Guiding you through the home-buying process, prioritizing your interests.",
    icon: Handshake
  },
  {
    id: 3,
    title: "Rental Management",
    description: "Managing tenant relations, maintenance, and finances to maximize rental returns.",
    icon: Key
  },
  {
    id: 4,
    title: "Investment Consulting",
    description: "Providing strategic advice to help you capitalize on real estate opportunities.",
    icon: TrendingUp
  },
  {
    id: 5,
    title: "Property Valuation",
    description: "Accurately assessing your property's value for sales, purchases, or investments.",
    icon: Scale
  },
  {
    id: 6,
    title: "Tailored Solutions",
    description: "Delivering customized real estate services aligned with your specific goals.",
    icon: Settings
  }
]

export function WhyChooseUsSection() {
  return (
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-block bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Why Choose Us
          </motion.div>

          <motion.h2
            className="text-4xl font-semibold text-[#2c2c2c] mb-6"
            style={{ fontSize: '36px', fontWeight: 600 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            EXPLORE OUR RANGE OF EXPERT REAL ESTATE SERVICES
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <service.icon className="w-8 h-8 text-[#2c2c2c]" />
                </div>
                <h3 className="text-xl font-bold text-[#2c2c2c]">
                  {service.title}
                </h3>
                <p className="text-[#2c2c2c] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
