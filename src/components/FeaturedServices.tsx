import React from 'react';
import fridge from '../assets/images/Fridge_1.webp'
import bath from '../assets/images/Bath.webp'
import washing1 from '../assets/images/Washing_machine.webp'
import Tap1 from '../assets/images/Tap1.webp'
import Bathroom from '../assets/images/Bath Cleaning.webp'

import { Service } from '../types';
const services: Service[] = [
  {
    id: 1,
    name: "Washing Machine Care",
    category: "Laundry",
    image: washing1,
    alt: "Washing machine repair and maintenance service by appliance experts",
  },
  {
    id: 2,
    name: "Fridge Repair",
    category: "Refrigeration",
    image: fridge,
    alt: "Professional fridge repair service by certified home appliance technicians",
  },
  {
    id: 3,
    name: "Bathroom Cleaning",
    category: "Cleaning",
    image: Bathroom,
    alt: "Professional Home Cleaning service for residential homes",
  },
  {
    id: 4,
    name: "Precision Tap & Cleaning",
    category: "Fixtures",
    image: Tap1,
    alt: "Expert tap repair and cleaning service for home fixtures",
  },
];

const FeaturedServices: React.FC<{ onBook: () => void }> = ({ onBook }) => {
  // Lazy load service cards for mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const visibleServices = isMobile ? services.slice(0, 2) : services;
  return (
    <section className="max-w-7xl mx-auto px-6" aria-labelledby="services-heading">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Home Appliance Repair",
          "provider": {
            "@type": "Organization",
            "name": "Ohmie"
          },
          "areaServed": "IN",
          "serviceType": "Home Appliance Repair"
        })}
      </script>
      <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
        <div className="max-w-xl text-left">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-[#ed155d]"></div>
            <span className="text-[#ed155d] text-xs font-black tracking-widest uppercase">Precision Services</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-neutral-900 tracking-tighter leading-none">
            Trusted Home Appliance <span className="text-[#ed155d]">Repair & Maintenance Services</span>
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
        {visibleServices.map((service) => {
          const imageSrc = typeof service.image === 'string' ? service.image : service.image.src;
          return (
            <div key={service.id} className="group relative flex flex-col h-full">
              <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-neutral-100 mb-6 flex-shrink-0 border border-neutral-100 shadow-sm transition-all group-hover:shadow-2xl group-hover:-translate-y-2 duration-500">
                <img 
                  src={imageSrc}
                  srcSet={`${imageSrc} 400w, ${imageSrc} 800w, ${imageSrc} 1200w`}
                  sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  alt={`Professional ${service.name} service for ${service.category} appliances`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" 
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-8 left-8 right-8 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <button
                    onClick={onBook} aria-label={`Book ${service.name} service with Ohmie`}
                    className="w-full py-4 bg-[#ed155d] text-white rounded-2xl font-bold text-sm shadow-xl hover:bg-[#c9124e] transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            <div className="px-2">
              <p className="text-[#ed155d] text-[10px] font-black tracking-[0.2em] uppercase mb-2">{service.category}</p>
              <h3 className="text-xl font-bold text-neutral-900 line-clamp-2 leading-tight group-hover:text-[#ed155d] transition-colors">{service.name}</h3>
              <p className="sr-only"> Professional {service.name.toLowerCase()} service for home appliances, handled by trained technicians with warranty-backed repairs.</p>

            </div>
          </div>
        );
      })}
      </div>
    </section>
  );
};

export default FeaturedServices;
