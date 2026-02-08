'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const galleryItems = [
  {
    id: 1,
    image: '/gallery-1.jpg',
    title: 'Living Room Carpet Cleaning',
    description: 'Professional deep steam cleaning restored this living room carpet to like-new condition.',
  },
  {
    id: 2,
    image: '/gallery-2.jpg',
    title: 'Upholstery Restoration',
    description: 'Expert cleaning brought this furniture back to pristine condition.',
  },
  {
    id: 3,
    image: '/gallery-3.jpg',
    title: 'Tile & Grout Cleaning',
    description: 'Sparkling clean tiles and bright white grout lines transform this bathroom.',
  },
  {
    id: 4,
    image: '/gallery-4.jpg',
    title: 'Pet-Friendly Cleaning',
    description: 'Eliminated pet stains while keeping the family safe with our pet-friendly treatments.',
  },
]

export function Gallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-16 md:py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our <span className="text-blue-400">Work Gallery</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            See the transformations we've achieved for our satisfied customers across Tampa Bay
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-72 w-full overflow-hidden bg-slate-800">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: hoveredId === item.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col justify-end p-6"
                >
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{
                      y: hoveredId === item.id ? 0 : 20,
                      opacity: hoveredId === item.id ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-300 text-sm">{item.description}</p>
                  </motion.div>
                </motion.div>
              </div>

              {/* Border Glow */}
              <motion.div
                animate={{
                  boxShadow:
                    hoveredId === item.id
                      ? '0 0 30px rgba(59, 130, 246, 0.5)'
                      : '0 0 0px rgba(59, 130, 246, 0)',
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 rounded-xl pointer-events-none"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 md:mt-16"
        >
          <a
            href="tel:727-458-5171"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/50"
          >
            See Your Project Transformed
          </a>
        </motion.div>
      </div>
    </section>
  )
}
