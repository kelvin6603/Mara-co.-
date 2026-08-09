import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustSafety } from './components/TrustSafety';
import { Packages } from './components/Packages';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BookingPage } from './components/BookingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#booking') {
        setCurrentPage('booking');
        window.scrollTo(0, 0);
      } else if (window.location.hash === '#dashboard') {
        setCurrentPage('dashboard');
        window.scrollTo(0, 0);
      } else {
        setCurrentPage('home');
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    // initial check
    if (window.location.hash === '#booking') {
      setCurrentPage('booking');
    } else if (window.location.hash === '#dashboard') {
      setCurrentPage('dashboard');
    }
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-200 selection:text-amber-900">
      {currentPage !== 'booking' && <Navbar isDashboard={currentPage === 'dashboard'} />}
      {currentPage === 'booking' ? (
        <BookingPage />
      ) : currentPage === 'dashboard' ? (
        <AdminDashboard />
      ) : (
        <>
          <Hero />
          <TrustSafety />
          <Packages />
          <Gallery />
          <Contact />
        </>
      )}
      <Footer />
      
      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/254741371780"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg shadow-black/10 hover:bg-[#1DA851] hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-medium group-hover:ml-2">
          Chat with us
        </span>
      </a>
    </div>
  );
}
