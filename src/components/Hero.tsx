import React from 'react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=2500")' }}
      >
        <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-stone-900/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
        <span className="text-amber-400 font-semibold tracking-widest uppercase text-sm mb-4 block">
          Welcome to the Wild
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-stone-50 mb-6 drop-shadow-lg leading-tight">
          Experience the <br className="hidden md:block"/> Authentic <i className="font-serif">Kenya</i>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-200 mb-10 font-light leading-relaxed">
          Embark on luxury Kenya safari tours tailored just for you. From the legendary Masai Mara to pristine Indian Ocean beach holidays.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#booking" className="bg-amber-700 hover:bg-amber-800 text-stone-50 px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 flex items-center shadow-xl">
            Book Your Safari
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          <a 
            href="#experiences" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('experiences')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-stone-50/10 hover:bg-stone-50/20 backdrop-blur-sm text-stone-50 border border-stone-50/30 px-8 py-4 rounded-full text-lg font-medium transition-colors"
          >
            View Packages
          </a>
        </div>
      </div>
    </div>
  );
}
