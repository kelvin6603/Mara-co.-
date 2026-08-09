import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-stone-900 text-stone-50 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-800/50 rounded-l-[100px] hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-amber-500 uppercase mb-3">Start Your Journey</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-6">Let's Plan Your Dream Safari</h3>
            <p className="text-lg text-stone-400 mb-10">
              Whether you are looking for a luxury Kenya safari or a family adventure, our safari specialists are here to craft your perfect itinerary.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mr-4 text-amber-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Call Us 24/7</h4>
                  <p className="text-stone-400 mb-1">For immediate assistance or bookings.</p>
                  <p className="text-xl font-semibold text-stone-100">0741371780</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mr-4 text-amber-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Email Us</h4>
                  <p className="text-stone-400 mb-1">We aim to reply within 2 hours.</p>
                  <p className="text-xl font-semibold text-stone-100">dreamtouradventures254@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mr-4 text-amber-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Head Office</h4>
                  <p className="text-stone-400">
                    Karen Office Park, Langata Road<br />
                    Nairobi, Kenya
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div id="quote" className="bg-stone-50 rounded-3xl p-8 md:p-10 text-stone-900 shadow-2xl">
            <h4 className="text-2xl font-serif font-bold mb-6">Request a Quote</h4>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-stone-100 border-transparent focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-stone-100 border-transparent focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl bg-stone-100 border-transparent focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Interested In</label>
                <select className="w-full px-4 py-3 rounded-xl bg-stone-100 border-transparent focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none text-stone-700">
                  <option>Luxury Masai Mara Safari</option>
                  <option>Classic Kenya Explorer</option>
                  <option>Bush & Beach Retreat</option>
                  <option>Samburu Special Five</option>
                  <option>Lakes & Rift Valley</option>
                  <option>Ol Pejeta Rhino Conservation</option>
                  <option>Kenya Beach Holidays</option>
                  <option>Family Safari Packages</option>
                  <option>Custom Tailored Itinerary</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-stone-100 border-transparent focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none resize-none" placeholder="Tell us about your dream trip..."></textarea>
              </div>

              <button className="w-full bg-amber-700 hover:bg-amber-800 text-stone-50 py-4 rounded-xl font-medium transition-colors text-lg mt-4">
                Send Inquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
