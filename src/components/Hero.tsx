
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white">
      {/* Background Image with Light Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=2000" 
          alt="Premium Kitchen"
          className="w-full h-full object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-white/10"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6">
        <div className="inline-block px-4 py-1.5 mb-8 border border-[#ed155d]/30 bg-[#ed155d]/5 rounded-full backdrop-blur-sm">
          <span className="text-[#ed155d] text-xs font-bold tracking-widest uppercase">The Future of Home</span>
        </div>
        <h2 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1] text-neutral-900">
          Elegance in <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 to-neutral-400">Every Detail.</span>
        </h2>
        <p className="text-lg md:text-xl text-neutral-600 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Crafting the next generation of home appliances where sophisticated design meets unparalleled intelligence. Experience the ohmie difference.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-10 py-4 bg-[#ed155d] text-white rounded-full font-bold hover:bg-[#c9124e] transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-[#ed155d]/20">
            Explore Collection
          </button>
          <button className="px-10 py-4 bg-white text-neutral-900 rounded-full font-bold border border-neutral-200 hover:bg-neutral-50 transition-all shadow-sm">
            Watch Story
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-[#ed155d] to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;
