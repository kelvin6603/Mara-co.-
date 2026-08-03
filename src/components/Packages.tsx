import React from 'react';
import { Clock, Map } from 'lucide-react';
import craterLake from '../assets/images/crater_lake_kenya_1785620864431.jpg';
import elephantMud from '../assets/images/elephant_mud_kenya_1785620875911.jpg';
import lioness from '../assets/images/lioness_roaring_1785620885704.jpg';
import giraffe from '../assets/images/giraffe_savannah_1785620896051.jpg';
import wildebeest from '../assets/images/wildebeest_migration_1_1785621674090.jpg';
import rhino from '../assets/images/rhino_and_calf_1_1785621659043.jpg';

export function Packages() {
  const packages = [
    {
      image: wildebeest,
      title: "The Great Migration Experience",
      location: "Masai Mara National Reserve",
      duration: "5 Days / 4 Nights",
      desc: "Witness the greatest wildlife spectacle on earth. Prime river crossing locations and luxury tented camps.",
      price: "From $2,450"
    },
    {
      image: elephantMud,
      title: "Classic Kenya Explorer",
      location: "Amboseli, Lake Nakuru, Mara",
      duration: "8 Days / 7 Nights",
      desc: "The ultimate African safari tour. See Kilimanjaro's elephants, rift valley flamingos, and big cat predators.",
      price: "From $3,800"
    },
    {
      image: lioness,
      title: "Bush & Beach Retreat",
      location: "Tsavo & Diani Beach",
      duration: "10 Days / 9 Nights",
      desc: "Combine the thrill of a luxury Kenya safari with the pristine white sands of the Indian Ocean.",
      price: "From $4,200"
    },
    {
      image: giraffe,
      title: "Samburu Special Five",
      location: "Samburu National Reserve",
      duration: "4 Days / 3 Nights",
      desc: "Discover the rugged northern frontier and its unique wildlife, including the Grevy's zebra and reticulated giraffe.",
      price: "From $1,950"
    },
    {
      image: craterLake,
      title: "Lakes & Rift Valley",
      location: "Lake Naivasha & Lake Nakuru",
      duration: "5 Days / 4 Nights",
      desc: "A birder's paradise. Explore the Great Rift Valley lakes, spot rhinos, and enjoy a boat safari among hippos.",
      price: "From $2,100"
    },
    {
      image: rhino,
      title: "Ol Pejeta Rhino Conservation",
      location: "Mount Kenya & Ol Pejeta",
      duration: "6 Days / 5 Nights",
      desc: "Track endangered rhinos, visit the chimpanzee sanctuary, and take in the stunning backdrop of Mount Kenya.",
      price: "From $3,100"
    }
  ];

  return (
    <section id="experiences" className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">Curated Journeys</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Kenya Safari Packages</h3>
            <p className="text-lg text-stone-600">
              Discover our most popular itineraries, perfectly balancing thrilling game drives with luxurious relaxation.
            </p>
          </div>
          <a href="#booking" className="shrink-0 bg-stone-900 hover:bg-stone-800 text-stone-50 px-6 py-3 rounded-full font-medium transition-colors">
            View All Itineraries
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div key={idx} className="bg-stone-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer border border-stone-200/50">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-stone-900/80 backdrop-blur-sm text-stone-50 px-3 py-1 rounded-full text-sm font-medium">
                  {pkg.price}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-4 text-sm text-stone-500 font-medium">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1.5 text-amber-700" />
                    {pkg.duration}
                  </div>
                  <div className="flex items-center">
                    <Map className="w-4 h-4 mr-1.5 text-amber-700" />
                    Kenya
                  </div>
                </div>
                <h4 className="text-2xl font-serif font-bold text-stone-900 mb-2 group-hover:text-amber-700 transition-colors">
                  {pkg.title}
                </h4>
                <p className="text-sm text-amber-700 font-semibold mb-4">{pkg.location}</p>
                <p className="text-stone-600 mb-6 line-clamp-3">
                  {pkg.desc}
                </p>
                <a href="#booking" className="inline-block w-full text-center bg-stone-100 hover:bg-amber-700 hover:text-stone-50 text-stone-900 px-4 py-3 rounded-xl font-medium transition-colors">
                  Inquire Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
