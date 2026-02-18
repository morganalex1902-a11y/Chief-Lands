'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { ContactForm } from './contact-form'

export function MapSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-800/50">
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
            Service <span className="text-blue-400">Coverage Area</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We proudly serve Tampa Bay and surrounding communities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3520.892688045097!2d-82.45849!3d27.94098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2c4d4d4d4d4d5%3A0x8c8c8c8c8c8c8c8c!2sTampa%20Bay!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-96 md:h-full"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-slate-900/50 backdrop-blur rounded-xl p-6 md:p-8 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>

              {/* Phone */}
              <motion.a
                href="tel:727-458-5171"
                whileHover={{ x: 8 }}
                className="flex items-start gap-4 mb-6 group cursor-pointer"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                  <Phone className="text-blue-400 group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">Call Us</p>
                  <p className="text-white font-semibold text-lg group-hover:text-blue-400 transition-colors">
                    727-458-5171
                  </p>
                </div>
              </motion.a>

              {/* Email */}
              <motion.a
                href="mailto:info@chieflands.com"
                whileHover={{ x: 8 }}
                className="flex items-start gap-4 mb-6 group cursor-pointer"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                  <Mail className="text-blue-400 group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">Email</p>
                  <p className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                    info@chieflands.com
                  </p>
                </div>
              </motion.a>

              {/* Hours */}
              <motion.div whileHover={{ x: 8 }} className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                  <Clock className="text-blue-400" size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">Business Hours</p>
                  <p className="text-white font-semibold">Mon - Sat: 8AM - 6PM</p>
                  <p className="text-slate-400 text-sm">Sunday: By Appointment</p>
                </div>
              </motion.div>

              {/* Service Area */}
              <motion.div whileHover={{ x: 8 }} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                  <MapPin className="text-blue-400" size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-2">Service Area</p>
                  <p className="text-white text-sm">
                    Tampa, St. Petersburg, Clearwater, Largo, Pinellas Park, Safety Harbor, and surrounding areas
                  </p>
                </div>
              </motion.div>
            </div>

            {/* CTA */}
            <motion.a
              href="tel:727-458-5171"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:shadow-blue-600/50"
            >
              <Phone size={20} />
              Call Now for Free Estimate
            </motion.a>
          </motion.div>
        </div>

        {/* Contact Form Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-slate-900/50 backdrop-blur rounded-xl p-8 md:p-12 border border-slate-700/50 max-w-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-2">Send Us Your Details</h3>
          <p className="text-slate-400 mb-8">
            Fill out the form below to get a free estimate. We'll respond within 24 hours.
          </p>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}
