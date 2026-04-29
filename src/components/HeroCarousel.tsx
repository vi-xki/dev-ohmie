import React from 'react';
import ohmie from '../assets/images/Ohmie.webp';
import ohmie1 from '../assets/images/Ohmie1.webp';


const Hero: React.FC<{ onBook: () => void }> = ({ onBook }) => {
  // Helper to detect mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return (
    <section 
      className="relative w-full h-screen flex items-center justify-center bg-[#050505] overflow-hidden"
      aria-label="Elite Appliance Restoration Hero"
    >
      {/* Cinematic Background Image with Light Leaks */}
      <div className="absolute inset-0 z-0">
        <img 
          src={isMobile ? ohmie1.src : ohmie.src}
          srcSet={
            isMobile
              ? `${ohmie1.src} 600w, ${ohmie1.src} 1200w, ${ohmie1.src} 2000w`
              : `${ohmie.src} 600w, ${ohmie.src} 1200w, ${ohmie.src} 2000w`}
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 100vw, 100vw"
          alt="Premium Appliance Close-up"
          loading="eager"
          className={`w-full h-full object-cover opacity-40 scale-110 transition-transform duration-[10000ms] ease-out ${isMobile ? '' : 'animate-slow-zoom'}`}
        />
        {/* Dramatic Lighting Overlays */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-transparent to-[#1a1a1a]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-transparent to-[#1a1a1a]"></div> */}
        {/* Brand Color Glow Accents */}
        {!isMobile && <div className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#ed155d]/10 rounded-full blur-[150px] animate-pulse"></div>}
        {!isMobile && <div className="absolute bottom-[10%] -right-[5%] w-[40%] h-[40%] bg-[#ed155d]/5 rounded-full blur-[120px] [animation-delay:2s] animate-pulse"></div>}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl px-8 flex flex-col items-center text-center">
        
        {/* Sophisticated Badge */}
        {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-3 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ed155d] animate-ping"></span>
          <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em]">Precision Restored</span>
        </div> */}

        {/* Refined Typography Heading */}
        <h2 className="flex flex-col gap-2 mb-10 select-none">
          <span className="text-white text-4xl md:text-6xl font-extrabold font-sans tracking-tighter leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-700">

          India’s First Choice
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ed155d] via-[#ff4d8d] to-[#ed155d] text-5xl md:text-[5rem] font-black tracking-tighter leading-[0.85] animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
          Home Appliance Repairs
          </span>
        </h2>

        {/* Minimal Subtext */}
         {/* High-Clarity Subtext */}
        <p className="text-white/70 text-base sm:text-xl md:text-2xl font-light max-w-3xl mx-auto mb-12 leading-relaxed animate-in fade-in duration-1000 delay-500 px-6">
          India's leading technical specialists for luxury appliances. We restore <span className="text-white font-bold border-b-2 border-[#ed155d]/60 pb-1">factory-grade performance</span> with white-glove precision.
        </p>

        {/* Stripe-style Button */}
        <div className="flex flex-col sm:flex-row items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
           <button 
            onClick={onBook}
            className="group relative w-full sm:w-auto px-8 py-4 md:px-12 md:py-5 bg-[#ed155d] text-white rounded-full font-bold text-lg shadow-[0_20px_50px_rgba(237,21,93,0.4)] hover:shadow-[0_25px_60px_rgba(237,21,93,0.5)] hover:scale-[1.05] active:scale-95 transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              Request Service
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* Decorative Vertical Scroll Indicator */}
       <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30 animate-pulse">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white via-white/40 to-transparent"></div>
      </div>

      {/* Tailwind Custom Animation Config is needed for slow-zoom */}
      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default Hero;




// import React, { useState, useEffect, useRef } from 'react';

// const slides = [
//   {
//     title: "Precision Engineering. Reborn.",
//     subtitle: "PREMIUM CARE",
//     description: "Expert diagnostics and repairs for the heart of your kitchen. We bring your luxury appliances back to life with surgical precision.",
//     image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=2000",
//   },
//   {
//     title: "The Silence of Perfection.",
//     subtitle: "LAUNDRY SYSTEMS",
//     description: "Restoring the harmony of your home with specialized engineering for high-performance washing and drying systems.",
//     image: "https://images.unsplash.com/photo-1517670869450-935f10257008?auto=format&fit=crop&q=80&w=2000",
//   },
//   {
//     title: "Culinary Mastery Restored.",
//     subtitle: "COOKING TECHNOLOGY",
//     description: "Induction, gas, or convection—our certified experts ensure your cooking station operates at peak performance.",
//     image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000",
//   }
// ];

// const HeroCarousel: React.FC<{ onBook: () => void }> = ({ onBook }) => {
//   const [current, setCurrent] = useState(0);
//   const [isTransitioning, setIsTransitioning] = useState(false);
//   const touchStartX = useRef<number | null>(null);
//   const touchEndX = useRef<number | null>(null);
//   const minSwipeDistance = 50;

//   useEffect(() => {
//     const timer = setInterval(() => {
//       handleNext();
//     }, 7000);
//     return () => clearInterval(timer);
//   }, []);

//   const handleNext = () => {
//     if (isTransitioning) return;
//     setIsTransitioning(true);
//     setCurrent((prev) => (prev + 1) % slides.length);
//     setTimeout(() => setIsTransitioning(false), 1000);
//   };

//   const handlePrev = () => {
//     if (isTransitioning) return;
//     setIsTransitioning(true);
//     setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
//     setTimeout(() => setIsTransitioning(false), 1000);
//   };

//   const onTouchStart = (e: React.TouchEvent) => {
//     touchEndX.current = null;
//     touchStartX.current = e.targetTouches[0].clientX;
//   };

//   const onTouchMove = (e: React.TouchEvent) => {
//     touchEndX.current = e.targetTouches[0].clientX;
//   };

//   const onTouchEnd = () => {
//     if (!touchStartX.current || !touchEndX.current) return;
//     const distance = touchStartX.current - touchEndX.current;
//     if (distance > minSwipeDistance) handleNext();
//     else if (distance < -minSwipeDistance) handlePrev();
//   };

//   return (
//     <section 
//       className="relative h-screen w-full overflow-hidden bg-black touch-pan-y"
//       aria-roledescription="carousel"
//       aria-label="Service Highlights"
//       onTouchStart={onTouchStart}
//       onTouchMove={onTouchMove}
//       onTouchEnd={onTouchEnd}
//     >
//       {/* Slides */}
//       {slides.map((slide, idx) => (
//         <div 
//           key={idx}
//           className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
//             current === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'
//           }`}
//           role="group"
//           aria-roledescription="slide"
//           aria-label={`${idx + 1} of ${slides.length}`}
//           aria-hidden={current !== idx}
//         >
//           <div className={`absolute inset-0 transform transition-transform duration-[7000ms] ease-linear ${
//             current === idx ? 'scale-110' : 'scale-100'
//           }`}>
//             <img 
//               src={slide.image} 
//               className="w-full h-full object-cover" 
//               alt="" 
//             />
//           </div>
          
//           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          
//           <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
//             <div className={`max-w-2xl transition-all duration-1000 delay-300 ${
//               current === idx ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
//             }`}>
//               <div className="inline-flex items-center gap-3 mb-6">
//                 <div className="w-12 h-[1px] bg-[#ed155d]"></div>
//                 <p className="text-[#ed155d] text-xs font-black tracking-[0.4em] uppercase">{slide.subtitle}</p>
//               </div>
              
//               <h2 className="text-5xl md:text-8xl font-black text-white leading-none mb-8 tracking-tighter">
//                 {slide.title.split('.').map((part, pidx) => (
//                   <span key={pidx} className="block">{part}{pidx === 0 && part.length > 0 ? '.' : ''}</span>
//                 ))}
//               </h2>
              
//               <p className="text-lg md:text-xl text-neutral-300 mb-12 font-light leading-relaxed max-w-lg">
//                 {slide.description}
//               </p>
              
//               <div className="flex flex-col sm:flex-row gap-6">
//                 <button 
//                   onClick={onBook}
//                   className="group px-10 py-5 bg-[#ed155d] text-white rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-[#ed155d]/30 flex items-center justify-center gap-3 overflow-hidden relative focus:outline-none focus:ring-2 focus:ring-[#ed155d] focus:ring-offset-2"
//                 >
//                   <span className="relative z-10">Book Expert Service</span>
//                   <svg className="w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                   </svg>
//                   <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
//                 </button>
                
//                 <button className="px-10 py-5 bg-transparent text-white rounded-full font-bold border border-white/20 hover:bg-white/10 transition-all backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2">
//                   View Expertise
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}

//       {/* Side Controls */}
//       <div className="hidden md:flex absolute right-12 bottom-12 z-30 gap-4">
//         <button 
//           onClick={handlePrev}
//           aria-label="Previous slide"
//           className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#ed155d] hover:border-[#ed155d] transition-all focus:outline-none focus:ring-2 focus:ring-[#ed155d]"
//         >
//           <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//           </svg>
//         </button>
//         <button 
//           onClick={handleNext}
//           aria-label="Next slide"
//           className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#ed155d] hover:border-[#ed155d] transition-all focus:outline-none focus:ring-2 focus:ring-[#ed155d]"
//         >
//           <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//           </svg>
//         </button>
//       </div>

//       {/* Progress Indicators */}
//       <div className="absolute bottom-0 left-0 w-full h-1.5 z-40 flex" role="progressbar" aria-valuenow={current + 1} aria-valuemin={1} aria-valuemax={slides.length}>
//         {slides.map((_, idx) => (
//           <div key={idx} className="flex-1 bg-white/10 relative overflow-hidden">
//             <div 
//               className={`absolute inset-0 bg-[#ed155d] transition-all duration-[7000ms] linear ${
//                 current === idx ? 'w-full' : 'w-0'
//               }`}
//             ></div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default HeroCarousel;


