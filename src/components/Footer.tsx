import React from 'react';
import { Compass, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 text-stone-50 mb-6">
              <Compass className="w-8 h-8 text-amber-600" />
              <span className="text-2xl font-serif font-bold tracking-tight">Mara&amp;Co.</span>
            </div>
            <p className="text-sm mb-6 leading-relaxed">
              Premium Kenya safari tours and holidays. Crafting unforgettable luxury experiences in the heart of Africa with local expertise and sustainable practices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-700 hover:text-stone-50 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-700 hover:text-stone-50 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-700 hover:text-stone-50 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-stone-50 font-bold mb-6">Experiences</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Kenya Safari Tours</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Masai Mara Safari</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Luxury Kenya Safari</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Kenya Beach Holidays</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Family Packages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-stone-50 font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Our Guides</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Responsible Tourism</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Travel Advice</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-stone-50 font-bold mb-6">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe for safari inspiration and exclusive offers.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-stone-900 border border-stone-800 text-stone-200 px-4 py-2 rounded-l-lg w-full focus:outline-none focus:border-amber-600"
              />
              <button className="bg-amber-700 hover:bg-amber-800 text-stone-50 px-4 py-2 rounded-r-lg transition-colors font-medium">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Mara & Co. Safaris. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
