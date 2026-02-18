'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/hooks/use-toast'
import { Label } from '@/components/ui/label'

type FormData = {
  name: string
  email: string
  phone: string
  address: string
  serviceType: string
  message: string
  smsConsent: boolean
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      smsConsent: false,
    },
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      toast({
        title: 'Success!',
        description: 'Your message has been sent. We will contact you soon.',
      })
      reset()
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send your message. Please try again or call us directly.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Name */}
      <div>
        <Label htmlFor="name" className="text-slate-300 mb-2 block">
          Full Name *
        </Label>
        <Input
          id="name"
          {...register('name', { required: 'Name is required' })}
          placeholder="John Doe"
          className="bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500"
        />
        {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <Label htmlFor="email" className="text-slate-300 mb-2 block">
          Email Address *
        </Label>
        <Input
          id="email"
          type="email"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Invalid email address',
            },
          })}
          placeholder="john@example.com"
          className="bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500"
        />
        {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <Label htmlFor="phone" className="text-slate-300 mb-2 block">
          Phone Number *
        </Label>
        <Input
          id="phone"
          type="tel"
          {...register('phone', {
            required: 'Phone number is required',
            pattern: {
              value: /^[\d\s\-\+\(\)]+$/,
              message: 'Invalid phone number',
            },
          })}
          placeholder="(727) 458-5171"
          className="bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500"
        />
        {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
      </div>

      {/* SMS Consent Checkbox */}
      <div className="bg-blue-950 border border-blue-800 p-4 rounded-lg">
        <div className="flex items-start gap-3">
          <Checkbox
            id="smsConsent"
            {...register('smsConsent')}
            className="mt-1"
          />
          <div className="flex-1">
            <Label htmlFor="smsConsent" className="text-slate-300 cursor-pointer font-normal">
              I would like to receive SMS messages from Chief Lands
            </Label>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              By checking this box, you agree to receive SMS messages from Chief Lands including appointment 
              reminders, service confirmations, and promotional offers. Message frequency may vary. Reply STOP 
              to opt out. Reply HELP for support. Message &amp; data rates may apply. View our{' '}
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
                Privacy Policy
              </a>{' '}
              and{' '}
              <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
                Terms of Service
              </a>.
            </p>
          </div>
        </div>
      </div>

      {/* Address */}
      <div>
        <Label htmlFor="address" className="text-slate-300 mb-2 block">
          Service Address
        </Label>
        <Input
          id="address"
          {...register('address')}
          placeholder="123 Main St, Tampa, FL 33602"
          className="bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500"
        />
      </div>

      {/* Service Type */}
      <div>
        <Label htmlFor="serviceType" className="text-slate-300 mb-2 block">
          Service Type
        </Label>
        <Input
          id="serviceType"
          {...register('serviceType')}
          placeholder="e.g., Carpet Cleaning, Pet Stain Treatment"
          className="bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500"
        />
      </div>

      {/* Message */}
      <div>
        <Label htmlFor="message" className="text-slate-300 mb-2 block">
          Message or Service Details
        </Label>
        <Textarea
          id="message"
          {...register('message')}
          placeholder="Tell us about your cleaning needs..."
          className="bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 resize-none"
          rows={4}
        />
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
      >
        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
      </motion.button>

      <p className="text-slate-400 text-xs text-center">
        * Required fields
      </p>
    </motion.form>
  )
}
