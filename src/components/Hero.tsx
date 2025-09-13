'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Component with rounded borders and margins */}
        <motion.div 
          className="relative overflow-hidden rounded-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Background Image */}
          <div className="relative h-[calc(100vh-6rem)]">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80"
              alt="Luxury Real Estate"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12 lg:p-16">
              {/* Top Content */}
              <div className="flex-1 flex flex-col justify-center">
                <motion.h1 
                  className="text-white font-semibold leading-tight mb-6"
                  style={{ fontSize: '80px' }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <span className="block">FIND YOUR</span>
                  <span className="block text-blue-300">PERFECT HOME</span>
                  <span className="block">TODAY</span>
                </motion.h1>
                
                <motion.p 
                  className="text-white mb-8 leading-relaxed max-w-2xl"
                  style={{ fontSize: '18px' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  We provide tailored real estate solutions, guiding you through every step with personalized experiences that meet your unique needs and aspirations.
                </motion.p>

                <motion.button 
                  className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2 w-fit"
                  style={{ fontSize: '16px' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Properties
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>

              {/* Bottom Stats */}
              <motion.div 
                className="flex flex-wrap gap-8 md:gap-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <div>
                  <div className="text-white font-bold text-4xl md:text-5xl">200+</div>
                  <div className="text-white/80 text-sm md:text-base">Projects Complete</div>
                </div>
                <div>
                  <div className="text-white font-bold text-4xl md:text-5xl">70+</div>
                  <div className="text-white/80 text-sm md:text-base">Happy Clients</div>
                </div>
                <div>
                  <div className="text-white font-bold text-4xl md:text-5xl">$10M+</div>
                  <div className="text-white/80 text-sm md:text-base">Project Value</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
