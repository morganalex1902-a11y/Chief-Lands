'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, CheckCircle, Star, ExternalLink, Briefcase, Clock, MapPin, Users } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Navbar } from '@/components/navbar'
import { Gallery } from '@/components/gallery'
import { MapSection } from '@/components/map-section'

const PHONE = '727-458-5171'
const PHONE_LINK = 'tel:727-458-5171'

const services = [
  {
    title: 'Carpet Cleaning',
    description: 'Professional deep steam cleaning for all carpet types. Removes dirt, allergens, and pet odors.',
    icon: '🧹',
  },
  {
    title: 'Pet Stain Treatment',
    description: 'Pet-safe treatments that eliminate stains and odors. Protect your family and pets.',
    icon: '🐾',
  },
  {
    title: 'Upholstery Cleaning',
    description: 'Restore furniture and fabric surfaces with our specialized cleaning methods.',
    icon: '🛋️',
  },
  {
    title: 'Tile & Grout Cleaning',
    description: 'Brighten tile and restore grout lines for a sparkling clean kitchen and bathrooms.',
    icon: '🏠',
  },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    text: 'Chief Lands did an amazing job cleaning our carpets! Our home looks brand new. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Mike Rodriguez',
    text: 'Great service, professional team, and fair pricing. They treated my pet stains perfectly.',
    rating: 5,
  },
  {
    name: 'Jennifer Lee',
    text: 'Very responsive and efficient. My upholstery looks incredible. Best cleaning service in Tampa Bay!',
    rating: 5,
  },
]

const whyChooseUs = [
  'Professional equipment and proven cleaning methods',
  'Pet-safe, eco-friendly treatments',
  'Reliable local service you can trust',
  'Clean, residue-free results guaranteed',
  'Free estimates and flexible scheduling',
  'Licensed and insured professionals',
]

export default function Page() {
  const [service, setService] = useState('')
  const [rooms, setRooms] = useState('')
  const [addOns, setAddOns] = useState<string[]>([])
  const [estimate, setEstimate] = useState<number | null>(null)

  const handleAddOnToggle = (addOn: string) => {
    setAddOns((prev) =>
      prev.includes(addOn) ? prev.filter((item) => item !== addOn) : [...prev, addOn]
    )
  }

  const calculateEstimate = () => {
    if (!service || !rooms) return
    let basePrice = 0
    if (service === 'carpet') basePrice = 150
    if (service === 'upholstery') basePrice = 120
    if (service === 'tile') basePrice = 180

    const roomCount = parseInt(rooms) || 1
    const addOnPrice = addOns.length * 50
    const total = basePrice + (roomCount - 1) * 75 + addOnPrice
    setEstimate(total)
  }

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 overflow-x-hidden">
      {/* Top Header Bar - Steam Brite Link */}
      <div className="bg-blue-700 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2 text-sm">
          <span>We proudly use products from</span>
          <a
            href="https://www.steam-brite.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold underline underline-offset-2 hover:text-blue-200 transition-colors"
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F0f00b454c21444a59a62cb373d89a358%2F6b107e1f6fc54fbda1e45c5933691847?format=webp&width=800&height=1200"
              alt="Steam Brite"
              className="h-5 inline-block"
            />
            Steam-Brite
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <Navbar />

      {/* Sticky Mobile Call Button */}
      <div className="fixed bottom-6 left-4 right-4 z-40 md:hidden">
        <a href={PHONE_LINK} className="block">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-full shadow-xl flex items-center justify-center gap-2 text-base"
          >
            <Phone size={20} />
            Call Now
          </motion.button>
        </a>
      </div>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Professional carpet cleaning"
            fill
            className="object-cover w-full h-full"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/80 to-slate-900" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h1
              variants={fadeUpVariants}
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-tight"
            >
              CHIEFLAND&apos;S CARPET CLEANING <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300">SERVICE L.LC</span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              className="text-lg md:text-xl text-slate-200 mb-8 text-balance max-w-2xl mx-auto"
            >
              Deep steam cleaning with pet-safe treatments. Transform your home's cleanliness in Tampa Bay
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8 md:mb-0 pb-16 sm:pb-0"
            >
              <a href={PHONE_LINK} className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:shadow-blue-600/50 transition-all duration-300"
                >
                  <Phone size={20} />
                  Call Now
                </motion.button>
              </a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 border border-slate-600 hover:border-slate-500"
              >
                Get Free Estimate
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-slate-300"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Licensed & Insured</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-slate-600" />
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Free Estimates</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-slate-600" />
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Pet-Safe Treatments</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-28 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-blue-400">Services</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Comprehensive cleaning solutions tailored to your home's needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
              >
                <Card className="p-6 bg-slate-900/80 border border-slate-700 hover:border-blue-500 rounded-xl transition-all duration-300 h-full shadow-lg hover:shadow-xl hover:shadow-blue-600/20 backdrop-blur">
                  <div className="text-5xl mb-4">{svc.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{svc.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{svc.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Why Choose <span className="text-blue-400">Chief Lands?</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              The trusted choice for professional carpet and floor cleaning in Tampa Bay
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {whyChooseUs.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="flex gap-4 items-start p-4 rounded-lg hover:bg-slate-800/50 transition-colors"
              >
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                <p className="text-lg text-slate-100">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Estimator */}
      <section id="estimate" className="py-20 md:py-28 bg-slate-800/50">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Get Your <span className="text-blue-400">Free Estimate</span>
            </h2>
            <p className="text-lg text-slate-300">
              Calculate an instant estimate with our online tool
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900 border border-slate-700 rounded-xl p-8 shadow-xl"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Service Type</label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="Select a service..." />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="carpet">Carpet Cleaning</SelectItem>
                    <SelectItem value="upholstery">Upholstery Cleaning</SelectItem>
                    <SelectItem value="tile">Tile & Grout Cleaning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-3">Number of Rooms</label>
                <Select value={rooms} onValueChange={setRooms}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="Select number of rooms..." />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? 'Room' : 'Rooms'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-3">Add-ons</label>
                <div className="space-y-3">
                  {['Pet Stain Treatment', 'Deodorizing', 'Spot Treatment'].map((addon) => (
                    <label key={addon} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-slate-800 transition-colors">
                      <input
                        type="checkbox"
                        checked={addOns.includes(addon)}
                        onChange={() => handleAddOnToggle(addon)}
                        className="w-5 h-5 rounded border-slate-600 bg-slate-700 cursor-pointer"
                      />
                      <span className="text-slate-100 font-medium">{addon} (+$50 each)</span>
                    </label>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={calculateEstimate}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 text-lg shadow-lg hover:shadow-xl hover:shadow-blue-600/50"
              >
                Calculate Estimate
              </motion.button>

              {estimate && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-gradient-to-br from-blue-600/20 to-blue-500/10 border-2 border-blue-500/50 rounded-xl p-8 text-center"
                >
                  <p className="text-slate-400 text-sm mb-2 font-medium">Estimated Price</p>
                  <p className="text-5xl font-bold text-blue-400 mb-4">${estimate}</p>
                  <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                    *Disclaimer: This is an estimate. Final price may vary based on specific conditions and
                    complexity.
                  </p>
                  <a href={PHONE_LINK} className="block">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
                    >
                      Call to Confirm
                    </motion.button>
                  </a>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products We Use - Steam Brite */}
      <section className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Products <span className="text-blue-400">We Use</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              We exclusively use professional-grade products from Steam-Brite to deliver the best results for your home
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 md:p-12 text-center shadow-xl"
          >
            <a
              href="https://www.steam-brite.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mb-6 hover:opacity-80 transition-opacity"
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F0f00b454c21444a59a62cb373d89a358%2F6b107e1f6fc54fbda1e45c5933691847?format=webp&width=800&height=1200"
                alt="Steam Brite - Professional Cleaning Equipment & Supplies"
                className="h-16 md:h-20 mx-auto"
              />
            </a>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              We Use This Company&apos;s Products Only
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              At Chiefland&apos;s Carpet Cleaning Service, we trust and exclusively use Steam-Brite&apos;s professional cleaning equipment and supplies. Their commercial-grade products ensure superior cleaning results, deeper stain removal, and longer-lasting freshness for your carpets and floors.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 bg-slate-700/50 px-4 py-2 rounded-full">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-slate-200 text-sm font-medium">Commercial-Grade Equipment</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-700/50 px-4 py-2 rounded-full">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-slate-200 text-sm font-medium">Professional Cleaning Solutions</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-700/50 px-4 py-2 rounded-full">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-slate-200 text-sm font-medium">Trusted Industry Supplier</span>
              </div>
            </div>
            <a
              href="https://www.steam-brite.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-600/50 inline-flex items-center gap-2"
              >
                Visit Steam-Brite
                <ExternalLink size={18} />
              </motion.button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Job Hiring */}
      <section id="careers" className="py-20 md:py-28 bg-slate-800/50">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              We&apos;re <span className="text-blue-400">Hiring</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Join our growing team and build a rewarding career in professional cleaning services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-6 bg-slate-900/80 border border-slate-700 hover:border-blue-500 rounded-xl transition-all duration-300 h-full shadow-lg hover:shadow-xl hover:shadow-blue-600/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Carpet Cleaning Technician</h3>
                </div>
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="flex items-center gap-1.5 text-sm text-slate-400">
                    <MapPin className="w-4 h-4" /> Tampa Bay, FL
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-slate-400">
                    <Clock className="w-4 h-4" /> Full-Time
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Operate professional steam cleaning equipment, perform carpet and upholstery cleaning, and deliver outstanding customer service. Training provided.
                </p>
                <a href={PHONE_LINK}>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    Apply Now
                  </Button>
                </a>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-6 bg-slate-900/80 border border-slate-700 hover:border-blue-500 rounded-xl transition-all duration-300 h-full shadow-lg hover:shadow-xl hover:shadow-blue-600/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Customer Service Representative</h3>
                </div>
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="flex items-center gap-1.5 text-sm text-slate-400">
                    <MapPin className="w-4 h-4" /> Tampa Bay, FL
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-slate-400">
                    <Clock className="w-4 h-4" /> Full-Time / Part-Time
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Handle scheduling, customer inquiries, and estimates. Be the friendly voice of Chief Lands and help our clients get the service they need.
                </p>
                <a href={PHONE_LINK}>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    Apply Now
                  </Button>
                </a>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-slate-900/80 border border-slate-700 rounded-xl p-8 text-center"
          >
            <h3 className="text-xl font-bold text-white mb-3">
              Don&apos;t See Your Role?
            </h3>
            <p className="text-slate-300 mb-6 max-w-xl mx-auto">
              We&apos;re always looking for motivated individuals to join our team. Call us to discuss opportunities.
            </p>
            <a href={PHONE_LINK}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-600/50 inline-flex items-center gap-2"
              >
                <Phone size={18} />
                Call to Inquire
              </motion.button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <Gallery />

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              What Our <span className="text-blue-400">Clients Say</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Join hundreds of satisfied customers across Tampa Bay
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
              >
                <Card className="p-6 bg-slate-900/80 border border-slate-700 hover:border-blue-500 rounded-xl h-full shadow-lg hover:shadow-xl hover:shadow-blue-600/20 backdrop-blur transition-all duration-300">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 mb-6 text-lg leading-relaxed italic">{`"${testimonial.text}"`}</p>
                  <p className="font-bold text-blue-400">{testimonial.name}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <MapSection />

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Ready to Transform Your Home?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-slate-100 mb-8 max-w-2xl mx-auto"
          >
            Get professional carpet cleaning today with our free estimates and pet-safe treatments
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href={PHONE_LINK}
            className="inline-block"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white hover:bg-slate-100 text-blue-600 hover:text-blue-700 font-bold py-4 px-10 rounded-lg transition-all duration-300 text-lg shadow-xl hover:shadow-2xl flex items-center gap-2 mx-auto"
            >
              <Phone size={20} />
              Call {PHONE} Now
            </motion.button>
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-white font-bold text-xl mb-3">Chief Lands</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Professional carpet & floor cleaning services serving Tampa Bay with excellence and integrity.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                    Carpet Cleaning
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                    Pet Stain Treatment
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                    Upholstery Cleaning
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                    Tile & Grout Cleaning
                  </a>
                </li>
              </ul>
            </div>

            {/* Areas */}
            <div>
              <h4 className="text-white font-semibold mb-4">Service Areas</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Tampa, FL</li>
                <li>St. Petersburg</li>
                <li>Clearwater</li>
                <li>Largo & Pinellas County</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <a href={PHONE_LINK} className="text-blue-400 hover:text-blue-300 font-semibold text-lg block mb-3">
                {PHONE}
              </a>
              <p className="text-slate-400 text-sm mb-2">Available Mon-Sat: 8AM - 6PM</p>
              <p className="text-slate-400 text-sm">Sunday by Appointment</p>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>&copy; {new Date().getFullYear()} Chief Lands. All rights reserved.</p>
            <p className="mt-2">Licensed • Insured • Local Tampa Bay Service • Free Estimates</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
