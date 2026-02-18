'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-slate-400 mb-8">Last Updated: {new Date().toLocaleDateString()}</p>
        
        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="text-slate-300 leading-relaxed">
              Chief Lands ("we," "us," "our," or "Company") is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and otherwise handle your 
              personal information when you visit our website, use our services, or communicate with us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              We collect personal information that you voluntarily provide to us, including:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Service address/location</li>
              <li>Service preferences and descriptions</li>
              <li>Any other information you choose to provide through contact forms or communications</li>
            </ul>
            <p className="text-slate-300 leading-relaxed mt-4">
              We may also collect technical information such as IP address, browser type, and pages visited 
              through standard web analytics tools.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              We use the personal information we collect for the following purposes:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li>Responding to your inquiries and requests</li>
              <li>Providing quotes and estimates for our services</li>
              <li>Scheduling and confirming service appointments</li>
              <li>Sending appointment reminders and service notifications</li>
              <li>Improving our website and services</li>
              <li>Compliance with legal obligations</li>
              <li>With your consent, sending promotional messages and updates about our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. SMS Consent and SMS Terms</h2>
            <p className="text-slate-300 leading-relaxed mb-4 font-semibold text-yellow-400">
              IMPORTANT: No mobile opt-in or text message consent will be shared with third parties or affiliates.
            </p>
            <p className="text-slate-300 leading-relaxed mb-4">
              If you opt-in to receive SMS (text message) communications from Chief Lands, you agree to the following:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li><strong>Message Types:</strong> We may send appointment reminders, service confirmations, promotional messages, and important updates about your service.</li>
              <li><strong>Frequency:</strong> Message frequency may vary depending on your service needs and communications preferences.</li>
              <li><strong>Opt-Out:</strong> Reply STOP to any message to unsubscribe from SMS communications at any time.</li>
              <li><strong>Help:</strong> Reply HELP to any message for support and assistance.</li>
              <li><strong>Message Rates:</strong> Message and data rates may apply depending on your mobile carrier.</li>
              <li><strong>No Third-Party Sharing:</strong> Your SMS consent will NOT be shared with third parties or affiliates under any circumstances.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Data Sharing</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              We do not sell, trade, or rent your personal information to third parties. We only share your 
              information in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li>With service providers who assist us in operating our website and conducting our business</li>
              <li>When required by law or to protect the rights, safety, or property of Chief Lands or others</li>
              <li>In connection with a business transaction or merger (your information would be part of those discussions)</li>
            </ul>
            <p className="text-slate-300 leading-relaxed mt-4 font-semibold text-yellow-400">
              Your SMS opt-in consent is NEVER shared with any third parties or affiliates.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Data Security</h2>
            <p className="text-slate-300 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal information 
              from unauthorized access, alteration, disclosure, or destruction. However, no transmission over the 
              internet or electronic storage is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Depending on your location, you may have the following rights:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li>Right to access your personal information</li>
              <li>Right to correct inaccurate information</li>
              <li>Right to request deletion of your information</li>
              <li>Right to opt-out of marketing communications</li>
              <li>Right to object to certain processing activities</li>
            </ul>
            <p className="text-slate-300 leading-relaxed mt-4">
              To exercise any of these rights, please contact us at (727) 458-5171 or through our contact form.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Cookies and Tracking</h2>
            <p className="text-slate-300 leading-relaxed">
              Our website may use cookies and similar tracking technologies to enhance your experience. 
              You can control cookie settings through your browser preferences. Please note that some features 
              of our website may not function properly if cookies are disabled.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Third-Party Links</h2>
            <p className="text-slate-300 leading-relaxed">
              Our website may contain links to third-party websites. We are not responsible for the privacy 
              practices or content of these external sites. Please review their privacy policies before 
              providing any personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Changes to This Privacy Policy</h2>
            <p className="text-slate-300 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our practices or for 
              other operational, legal, or regulatory reasons. We will notify you of any material changes by 
              posting the updated policy on our website and updating the "Last Updated" date at the top of this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
            <p className="text-slate-300 leading-relaxed">
              If you have questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className="mt-4 bg-slate-800 p-6 rounded-lg">
              <p className="text-slate-300"><strong>Chief Lands</strong></p>
              <p className="text-slate-300">Phone: (727) 458-5171</p>
              <p className="text-slate-300">Email: info@chieflands.com</p>
            </div>
          </section>

          <section className="mt-12 pt-8 border-t border-slate-700">
            <p className="text-slate-400 text-sm">
              See also our <Link href="/terms-of-service" className="text-blue-400 hover:text-blue-300 underline">
                Terms of Service
              </Link>
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  )
}
