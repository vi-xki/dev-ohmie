
import React from 'react';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[4rem] p-12 md:p-24 shadow-sm border border-neutral-100 flex flex-col lg:flex-row items-center gap-16 relative">
          
          {/* Mobile Mockup Area */}
          <div className="w-full lg:w-1/2 flex justify-center relative">
            <div className="w-[280px] h-[580px] bg-white border-[8px] border-neutral-900 rounded-[3rem] shadow-2xl relative overflow-hidden">
               {/* App Header */}
               <div className="h-6 w-32 bg-neutral-900 absolute top-0 left-1/2 -translate-x-1/2 rounded-b-xl z-20"></div>
               
               <div className="p-6 pt-12">
                  <div className="mb-6">
                     <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-neutral-400">OHMIE REPAIR</span>
                        <div className="w-8 h-8 rounded-full bg-neutral-100"></div>
                     </div>
                     <div className="p-4 bg-white border border-neutral-100 rounded-2xl shadow-sm flex gap-4 items-center">
                        <div className="w-12 h-12 bg-[#ed155d]/10 rounded-xl flex items-center justify-center">🛠️</div>
                        <div>
                           <p className="text-xs font-bold text-neutral-800">AC Service</p>
                           <p className="text-[10px] text-neutral-400">Premium Diagnostics</p>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-3 mb-8">
                    <button className="w-full py-4 bg-[#ed155d] text-white rounded-2xl text-xs font-bold shadow-lg shadow-[#ed155d]/20">Book Now</button>
                    <button className="w-full py-4 bg-white border border-[#ed155d] text-[#ed155d] rounded-2xl text-xs font-bold">Schedule Later</button>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                    <p className="text-[10px] font-black text-neutral-400 uppercase mb-3">Select Date</p>
                    <div className="flex gap-2">
                       <div className="flex-1 p-2 bg-white rounded-xl border border-[#ed155d] text-center">
                          <p className="text-[10px] text-neutral-400">TODAY</p>
                          <p className="text-xs font-bold">18</p>
                       </div>
                       <div className="flex-1 p-2 bg-white rounded-xl text-center">
                          <p className="text-[10px] text-neutral-400">SUN</p>
                          <p className="text-xs font-bold">19</p>
                       </div>
                       <div className="flex-1 p-2 bg-white rounded-xl text-center">
                          <p className="text-[10px] text-neutral-400">MON</p>
                          <p className="text-xs font-bold">20</p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>

            {/* App Store Buttons Overlay */}
            <div className="absolute -bottom-8 -left-4 md:-left-12 flex flex-col gap-3 z-30">
               <button className="bg-black text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-2xl hover:scale-105 transition-transform">
                  <div className="text-2xl">📱</div>
                  <div className="text-left">
                    <p className="text-[8px] opacity-60">GET IT ON</p>
                    <p className="text-xs font-bold">Google Play</p>
                  </div>
               </button>
               <button className="bg-black text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-2xl hover:scale-105 transition-transform">
                  <div className="text-2xl">🍎</div>
                  <div className="text-left">
                    <p className="text-[8px] opacity-60">Download on the</p>
                    <p className="text-xs font-bold">App Store</p>
                  </div>
               </button>
            </div>
          </div>

          {/* Steps Content Area */}
          <div className="w-full lg:w-1/2 space-y-16">
             <div className="relative">
                <div className="absolute -left-10 top-0 w-px h-full bg-neutral-100 hidden lg:block"></div>
                
                <div className="mb-12 relative">
                   <span className="inline-block px-6 py-2 bg-[#ed155d] text-white rounded-full text-xs font-black tracking-widest uppercase mb-6 shadow-xl shadow-[#ed155d]/20">Step 1</span>
                   <h4 className="text-3xl font-black text-neutral-900 mb-4 uppercase tracking-tighter">OHMIE YOUR WAY</h4>
                   <p className="text-neutral-500 font-medium leading-relaxed max-w-md">
                      Need help now? Get an ohmie expert at your doorstep in just 10 minutes. Prefer a later time? Schedule what works best for you.
                   </p>
                </div>

                <div className="mb-12 relative">
                   <span className="inline-block px-6 py-2 bg-[#ed155d]/40 text-white rounded-full text-xs font-black tracking-widest uppercase mb-6 shadow-lg">Step 2</span>
                   <h4 className="text-3xl font-black text-neutral-400 mb-4 uppercase tracking-tighter">SET TIME & DURATION</h4>
                   <p className="text-neutral-400 font-medium leading-relaxed max-w-md">
                      Choose a time, set the duration, and get multiple tasks done in one professional booking.
                   </p>
                </div>

                <div className="relative">
                   <span className="inline-block px-6 py-2 bg-[#ed155d]/20 text-white rounded-full text-xs font-black tracking-widest uppercase mb-6">Step 3</span>
                   <h4 className="text-3xl font-black text-neutral-200 mb-4 uppercase tracking-tighter">EXPERIENCE EXCELLENCE</h4>
                   <p className="text-neutral-200 font-medium leading-relaxed max-w-md">
                      Our experts arrive, diagnose, and repair with unmatched precision, leaving your home better than ever.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
