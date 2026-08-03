import React from 'react';
import { Camera } from 'lucide-react';
import craterLake from '../assets/images/crater_lake_kenya_1785620864431.jpg';
import elephantMud from '../assets/images/elephant_mud_kenya_1785620875911.jpg';
import lioness from '../assets/images/lioness_roaring_1785620885704.jpg';
import giraffe from '../assets/images/giraffe_savannah_1785620896051.jpg';
import wildebeest from '../assets/images/wildebeest_migration_1_1785621674090.jpg';
import rhino from '../assets/images/rhino_and_calf_1_1785621659043.jpg';

export function Gallery() {
  const images = [
    {
      url: wildebeest,
      caption: "The Great Migration in the Masai Mara",
      span: "md:col-span-2 md:row-span-2"
    },
    {
      url: lioness,
      caption: "Lioness roaring in the savannah",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      url: giraffe,
      caption: "Graceful reticulated giraffe",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      url: rhino,
      caption: "Black rhino and calf",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      url: craterLake,
      caption: "Pristine crater lake in the Kenyan mountains",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      url: elephantMud,
      caption: "Elephant enjoying a mud bath",
      span: "md:col-span-2 md:row-span-1"
    }
  ];

  return (
    <section className="py-24 bg-stone-900 text-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-amber-500 uppercase mb-3 flex items-center">
              <Camera className="w-4 h-4 mr-2" />
              Moments to Remember
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-4">The Kenya Visual Experience</h3>
            <p className="text-lg text-stone-400">
              Immerse yourself in the breathtaking landscapes and majestic wildlife that await you on our carefully curated safaris.
            </p>
          </div>
          <div className="shrink-0">
            <a href="#booking" className="bg-stone-800 hover:bg-stone-700 text-stone-50 px-6 py-3 rounded-full font-medium transition-colors border border-stone-700 hover:border-stone-600 inline-block">
              Start Your Adventure
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[1200px] md:h-[800px]">
          {images.map((image, idx) => (
            <div 
              key={idx} 
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${image.span} h-full`}
            >
              <img 
                src={image.url} 
                alt={image.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="p-6 text-lg font-medium text-stone-50 drop-shadow-md">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
