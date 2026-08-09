import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Compass } from 'lucide-react';

export function Navbar({ isBookingPage = false, isDashboard = false }: { isBookingPage?: boolean, isDashboard?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = isBookingPage || isDashboard ? (
    <a href="#" className={`text-sm font-medium hover:text-amber-600 transition-colors ${isScrolled || isBookingPage || isDashboard ? 'text-stone-600' : 'text-stone-200'}`}>Back to Home</a>
  ) : (
    <>
      <a href="#experiences" className={`text-sm font-medium hover:text-amber-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Experiences</a>
      <a href="#about" className={`text-sm font-medium hover:text-amber-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>The Difference</a>
      <a href="#contact" className={`text-sm font-medium hover:text-amber-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Contact</a>
      <a href="#dashboard" className={`text-sm font-medium hover:text-amber-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Admin Portal</a>
    </>
  );

  const isDarkText = isScrolled || isBookingPage || isDashboard;
  const navBg = (isBookingPage || isDashboard)
    ? 'bg-stone-50 border-b border-stone-200 py-4' 
    : (isScrolled ? 'bg-stone-50/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6');

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center space-x-2">
            <Compass className={`w-8 h-8 ${isDarkText ? 'text-amber-700' : 'text-stone-50'}`} />
            <span className={`text-2xl font-serif font-bold tracking-tight ${isDarkText ? 'text-stone-900' : 'text-stone-50'}`}>
              Mara&amp;Co.
            </span>
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks}
            
            <div className={`flex items-center space-x-2 ${isDarkText ? 'text-stone-900' : 'text-stone-50'}`}>
              <Phone className="w-4 h-4" />
              <span className="text-sm font-semibold">0741371780</span>
            </div>
            
            {!isBookingPage && (
              <a href="#booking" className="bg-amber-700 hover:bg-amber-800 text-stone-50 px-6 py-2.5 rounded-full text-sm font-medium transition-colors">
                Book Your Safari
              </a>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`${isDarkText ? 'text-stone-900' : 'text-stone-50'}`}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-stone-50 shadow-lg border-t border-stone-200">
          <div className="px-4 pt-2 pb-6 space-y-4">
            {isBookingPage || isDashboard ? (
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-stone-900">Back to Home</a>
            ) : (
              <>
                <a href="#experiences" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-stone-900">Experiences</a>
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-stone-900">The Difference</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-stone-900">Contact</a>
                <a href="#dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-stone-900">Admin Portal</a>
              </>
            )}
            <div className="px-3 py-2 flex items-center space-x-2 text-amber-700 font-semibold">
              <Phone className="w-5 h-5" />
              <span>0741371780</span>
            </div>
            {!(isBookingPage || isDashboard) && (
              <a href="#booking" onClick={() => setMobileMenuOpen(false)} className="block w-full text-center bg-amber-700 text-stone-50 px-6 py-3 rounded-full font-medium">
                Book Your Safari
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
