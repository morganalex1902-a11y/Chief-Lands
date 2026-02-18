'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-slate-400 mb-8">Last Updated: {new Date().toLocaleDateString()}</p>
        
        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-slate-300 leading-relaxed">
              By accessing and using this website, you accept and agree to be bound by the terms and 
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Use of Service</h2>
            <p className="text-slate-300 leading-relaxed">
              Chief Lands grants you a limited license to access and use our website for the purpose of 
              exploring our services and requesting quotes or estimates. You agree not to use this website 
              for any unlawful purpose or in violation of any laws or regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. SMS Communication Policy</h2>
            <p className="text-slate-300 leading-relaxed mb-4 font-semibold text-lg">
              By consenting to receive SMS (text) messages from Chief Lands, you agree to the following terms:
            </p>
            
            <div className="bg-slate-800 p-6 rounded-lg mb-6">
              <p className="text-slate-300 leading-relaxed">
                <strong>"If you consent to receive conversational/promotional SMS from Chief Lands, you agree 
                to receive messages regarding your service requests, appointment reminders, and promotional offers 
                about our cleaning services and special offers."</strong>
              </p>
            </div>

            <h3 className="text-xl font-bold mb-3">3.1 Types of Messages</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              We may send you the following types of SMS messages:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4 mb-4">
              <li><strong>Appointment Reminders:</strong> Notifications about scheduled cleaning appointments</li>
              <li><strong>Service Confirmations:</strong> Confirmation of bookings and service details</li>
              <li><strong>Promotional Messages:</strong> Special offers, discounts, and seasonal promotions</li>
              <li><strong>Service Updates:</strong> Important information about your service or account</li>
              <li><strong>Follow-up Messages:</strong> Post-service follow-ups and feedback requests</li>
            </ul>

            <h3 className="text-xl font-bold mb-3">3.2 Frequency</h3>
            <p className="text-slate-300 leading-relaxed">
              <strong>Message frequency may vary</strong> depending on your appointment schedule, 
              preferences, and your interaction with Chief Lands. You will not receive messages more frequently 
              than operationally necessary for the purposes listed above.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-4">3.3 Opt-Out Instructions</h3>
            <p className="text-slate-300 leading-relaxed mb-2">
              You can unsubscribe from SMS communications at any time:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li><strong>Reply STOP</strong> to any message to immediately unsubscribe from all SMS communications</li>
              <li>After replying STOP, you will receive a confirmation message</li>
              <li>You will no longer receive SMS messages from Chief Lands</li>
            </ul>

            <h3 className="text-xl font-bold mb-3 mt-4">3.4 Help and Support</h3>
            <p className="text-slate-300 leading-relaxed">
              <strong>Reply HELP</strong> to any text message to receive help and information about 
              Chief Lands SMS program. You can also contact us at (727) 458-5171 or through our website contact form.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-4">3.5 Message and Data Rates</h3>
            <p className="text-slate-300 leading-relaxed">
              <strong>Message and data rates may apply</strong> depending on your mobile service plan and 
              carrier. Standard SMS rates from your wireless provider may apply. Chief Lands is not responsible 
              for any carrier charges. Contact your wireless provider for information about your messaging plan.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-4">3.6 No Third-Party Sharing</h3>
            <p className="text-slate-300 leading-relaxed bg-yellow-400 text-slate-900 p-4 rounded-lg font-semibold">
              No mobile opt-in or text message consent will be shared with third parties or affiliates. 
              Your SMS consent is exclusively maintained by Chief Lands and used only for the purposes described in this agreement.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-4">3.7 Consent Requirement</h3>
            <p className="text-slate-300 leading-relaxed">
              SMS opt-in is <strong>completely voluntary and optional</strong>. You are not required to provide 
              SMS consent to receive our services or get a quote. If you decline SMS opt-in, you can still contact 
              us via phone at (727) 458-5171 or email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Disclaimer of Warranties</h2>
            <p className="text-slate-300 leading-relaxed">
              This website and all services are provided on an "as-is" and "as available" basis. Chief Lands makes 
              no representations or warranties, express or implied, regarding the website or services, including 
              implied warranties of merchantability or fitness for a particular purpose.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Limitation of Liability</h2>
            <p className="text-slate-300 leading-relaxed">
              To the maximum extent permitted by law, Chief Lands shall not be liable for any indirect, incidental, 
              special, consequential, or punitive damages resulting from your use of or inability to use the website 
              or services, even if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Limitation on Service Guarantees</h2>
            <p className="text-slate-300 leading-relaxed">
              While we strive to provide excellent service, Chief Lands does not guarantee specific results or 
              outcomes from our cleaning services. Results may vary depending on the condition, type, and age of 
              materials being cleaned.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
            <p className="text-slate-300 leading-relaxed">
              All content on this website, including text, graphics, logos, images, and software, is the property 
              of Chief Lands or its content suppliers and is protected by international copyright laws. You may not 
              reproduce, distribute, or transmit any content without our prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. User Content</h2>
            <p className="text-slate-300 leading-relaxed">
              By submitting any content, feedback, or testimonials to Chief Lands, you grant us the right to use, 
              modify, and publish such content without further notification or compensation to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Modification of Terms</h2>
            <p className="text-slate-300 leading-relaxed">
              Chief Lands reserves the right to modify these terms at any time. Changes will be effective immediately 
              upon posting to the website. Your continued use of the website constitutes your acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Governing Law</h2>
            <p className="text-slate-300 leading-relaxed">
              These Terms of Service shall be governed by and construed in accordance with the laws of the State of 
              Florida, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact Information</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              If you have questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-slate-800 p-6 rounded-lg">
              <p className="text-slate-300"><strong>Chief Lands</strong></p>
              <p className="text-slate-300">Phone: (727) 458-5171</p>
              <p className="text-slate-300">Email: info@chieflands.com</p>
            </div>
          </section>

          <section className="mt-12 pt-8 border-t border-slate-700">
            <p className="text-slate-400 text-sm">
              See also our <Link href="/privacy-policy" className="text-blue-400 hover:text-blue-300 underline">
                Privacy Policy
              </Link>
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  )
}
