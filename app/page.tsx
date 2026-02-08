'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, CheckCircle, Star, MapPin, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Call Button - Mobile */}
      <div className="fixed bottom-6 left-4 right-4 z-40 md:hidden">
        <a href={PHONE_LINK}>
          <Button
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-14 font-semibold text-base shadow-lg"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call Now: {PHONE}
          </Button>
        </a>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">Chief Lands</div>
          <a href={PHONE_LINK} className="hidden md:block">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Phone className="h-4 w-4" />
              {PHONE}
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 hero-gradient">
        <div className="absolute inset-0 water-effect pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
            className="text-center"
          >
            <motion.h1
              variants={fadeUpVariants}
              className="text-4xl md:text-6xl font-bold text-primary mb-4 text-balance"
            >
              Professional Carpet & Floor Cleaning for Tampa Bay
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance"
            >
              Deep steam cleaning with pet-safe treatments. Get your carpets, upholstery, and tiles sparkling clean.
            </motion.p>
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8 md:mb-0 pb-16 sm:pb-0"
            >
              <a href={PHONE_LINK}>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 font-semibold bg-transparent"
                onClick={() => document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Free Estimate
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground mb-12"
          >
            Comprehensive cleaning solutions for your home
          </motion.p>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 service-card-hover border-2 border-border hover:border-primary/50">
                  <div className="text-4xl mb-3">{svc.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-primary">{svc.title}</h3>
                  <p className="text-muted-foreground">{svc.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary"
          >
            Why Choose Chief Lands?
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {whyChooseUs.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start"
              >
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Quote Estimator */}
      <section id="estimate" className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary"
          >
            Get a Free Estimate
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground mb-12"
          >
            Calculate an instant estimate below
          </motion.p>

          <Card className="p-8 border-2 border-border">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Service Type</label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a service..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="carpet">Carpet Cleaning</SelectItem>
                    <SelectItem value="upholstery">Upholstery Cleaning</SelectItem>
                    <SelectItem value="tile">Tile & Grout Cleaning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Number of Rooms</label>
                <Select value={rooms} onValueChange={setRooms}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select number of rooms..." />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? 'Room' : 'Rooms'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Add-ons</label>
                <div className="space-y-2">
                  {['Pet Stain Treatment', 'Deodorizing', 'Spot Treatment'].map((addon) => (
                    <label key={addon} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addOns.includes(addon)}
                        onChange={() => handleAddOnToggle(addon)}
                        className="w-4 h-4 rounded border-border"
                      />
                      <span className="text-sm">{addon} (+$50 each)</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 font-semibold"
                onClick={calculateEstimate}
              >
                Calculate Estimate
              </Button>

              {estimate && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-accent/10 border-2 border-accent rounded-lg p-6 text-center"
                >
                  <p className="text-sm text-muted-foreground mb-2">Estimated Price</p>
                  <p className="text-4xl font-bold text-primary mb-4">${estimate}</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    *Disclaimer: This is an estimate. Final price may vary based on specific conditions and
                    complexity.
                  </p>
                  <a href={PHONE_LINK}>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Call to Confirm
                    </Button>
                  </a>
                </motion.div>
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary"
          >
            What Our Clients Say
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 border-2 border-border h-full flex flex-col">
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 flex-grow">{`"${testimonial.text}"`}</p>
                  <p className="font-semibold text-primary">{testimonial.name}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary"
          >
            Our Service Area
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground mb-8"
          >
            Professional cleaning services throughout Tampa Bay and surrounding areas
          </motion.p>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex gap-3 items-start">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Service Areas Include:</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Tampa</li>
                    <li>• St. Petersburg</li>
                    <li>• Clearwater</li>
                    <li>• Largo</li>
                    <li>• Pinellas County</li>
                    <li>• Hillsborough County</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-secondary/50 rounded-lg p-6 border-2 border-border"
            >
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-primary/30 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">Google Map would appear here</p>
                  <p className="text-xs text-muted-foreground mt-2">Tampa Bay, FL</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Ready to Get Your Carpets Clean?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg mb-8 opacity-95"
          >
            Contact us today for a free estimate and professional cleaning service
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <a href={PHONE_LINK}>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-14 px-8">
                <Phone className="mr-2 h-5 w-5" />
                Call {PHONE}
              </Button>
            </a>
            <p className="text-sm opacity-80">
              Available for quick phone quotes and scheduling
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-3">Chief Lands</h3>
              <p className="text-sm opacity-80">Professional carpet & floor cleaning services for Tampa Bay</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Service Areas</h4>
              <ul className="text-sm space-y-1 opacity-80">
                <li>Tampa Bay, FL</li>
                <li>Pinellas County</li>
                <li>Hillsborough County</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Contact</h4>
              <a href={PHONE_LINK} className="text-sm font-semibold hover:underline">
                {PHONE}
              </a>
              <p className="text-xs opacity-80 mt-2">Available 7 days a week</p>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
            <p>&copy; {new Date().getFullYear()} Chief Lands. All rights reserved.</p>
            <p className="mt-2">Licensed • Insured • Local Tampa Bay Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
