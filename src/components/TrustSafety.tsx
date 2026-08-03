import React from 'react';
import { MapPin, ShieldCheck, TreePine, Headset, Star, Tent } from 'lucide-react';

export function TrustSafety() {
  const features = [
    {
      icon: <MapPin className="w-8 h-8 text-amber-700" />,
      title: "Local Kenyan Expertise",
      desc: "Born and raised in Kenya, our team knows every hidden trail and seasonal movement of the wildlife."
    },
    {
      icon: <Star className="w-8 h-8 text-amber-700" />,
      title: "Experienced Safari Guides",
      desc: "Travel with certified KPSGA guides who bring the savannah to life with their profound knowledge."
    },
    {
      icon: <Tent className="w-8 h-8 text-amber-700" />,
      title: "Carefully Selected Accommodations",
      desc: "From authentic bush camps to ultra-luxury lodges, we personally vet every property for quality."
    },
    {
      icon: <TreePine className="w-8 h-8 text-amber-700" />,
      title: "Responsible & Sustainable",
      desc: "We practice ethical tourism that directly benefits local communities and wildlife conservation."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber-700" />,
      title: "Secure Booking Process",
      desc: "Book with confidence using our bank-grade secure payment system and flexible cancellation policies."
    },
    {
      icon: <Headset className="w-8 h-8 text-amber-700" />,
      title: "24/7 Guest Support",
      desc: "From the moment you land to your departure, our concierge team is available around the clock."
    }
  ];

  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">Why Choose Us</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Your Trust, Our Priority</h3>
          <p className="text-lg text-stone-600">
            We don't just sell tours; we craft transformative African journeys. When you book your Kenya safari with us, you are guaranteed peace of mind, authenticity, and unparalleled service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-6 group-hover:bg-amber-100 transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-stone-900 mb-3">{feature.title}</h4>
              <p className="text-stone-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
