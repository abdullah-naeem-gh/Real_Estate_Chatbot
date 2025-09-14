'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Eye, Target } from 'lucide-react'

export function AboutSection() {
  return (
    <section className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-block bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Who We Are
            </motion.div>

            <motion.h2
              className="text-4xl font-bold text-[#2c2c2c] mb-6 leading-tight"
              style={{ fontSize: '36px', fontWeight: 700 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              REDEFINING<br />
              EXCELLENCE IN REAL<br />
              ESTATE
            </motion.h2>

            <motion.p
              className="text-lg text-[#2c2c2c] mb-8 leading-relaxed"
              style={{ fontSize: '18px', fontWeight: 400 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              We specialize in luxury properties, sustainable homes, and vacation rentals — driven by a passion for exceptional living and a commitment to quality, innovation, and client satisfaction.
            </motion.p>

            {/* Statistics Grid */}
            <motion.div
              className="grid grid-cols-2 gap-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div>
                <div className="text-4xl font-bold text-[#2c2c2c] mb-1">200+</div>
                <div className="text-sm text-gray-600">Projects Complete</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#2c2c2c] mb-1">70+</div>
                <div className="text-sm text-gray-600">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#2c2c2c] mb-1">$10M+</div>
                <div className="text-sm text-gray-600">Project Value</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#2c2c2c] mb-1">90%</div>
                <div className="text-sm text-gray-600">Client Retention Rate</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Professional Real Estate Team"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Vision and Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Our Vision Card */}
          <motion.div
            className="bg-gray-50 p-8 rounded-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200">
                <Eye className="w-6 h-6 text-[#2c2c2c]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2c2c2c] mb-3">Our Vision</h3>
                <p className="text-[#2c2c2c] leading-relaxed">
                  To be a leader in the real estate market, offering unparalleled services in luxury, sustainability, and vacation properties.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Our Mission Card */}
          <motion.div
            className="bg-gray-50 p-8 rounded-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200">
                <Target className="w-6 h-6 text-[#2c2c2c]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2c2c2c] mb-3">Our Mission</h3>
                <p className="text-[#2c2c2c] leading-relaxed">
                  To create exceptional living experiences through innovation, sustainability, and personalized service in modern real estate.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
