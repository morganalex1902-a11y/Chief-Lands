import Link from 'next/link'
import { Phone } from 'lucide-react'

const PHONE = '727-458-5171'
const PHONE_LINK = 'tel:727-458-5171'

export function Footer() {
  return (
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
                <a href="/#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Carpet Cleaning
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Pet Stain Treatment
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Upholstery Cleaning
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-blue-400 transition-colors">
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

        {/* Legal Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href="/privacy-policy" className="text-slate-400 hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-slate-400 hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Chief Lands. All rights reserved.</p>
          <p className="mt-2">Licensed • Insured • Local Tampa Bay Service • Free Estimates</p>
        </div>
      </div>
    </footer>
  )
}
