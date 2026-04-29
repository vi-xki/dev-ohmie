import React from 'react';
import { ShieldCheck, Package, Users, Clock, Sparkles } from 'lucide-react';


const Features: React.FC = () => {
  const expertiseItems = [
    {
      title: "Master Technicians",
      description: "Our engineers undergo over 500 hours of specialized training on premium Indian and international appliances.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      title: "Genuine Inventory",
      description: "We use high-quality, carefully sourced components to ensure every repair works perfectly.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      title: "Advanced Diagnostics",
      description: "We carefully check every system to catch problems early and keep your appliances running smoothly.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    }
  ];

  const standards = [
    { value: "100%", label: "Quality Assured", icon: ShieldCheck, glow: "hover:shadow-[0_0_40px_-10px_rgba(237,21,93,0.3)]", accent: "group-hover/card:bg-emerald-400" },
    { value: "Direct", label: "Trusted Supply", icon: Package, glow: "hover:shadow-[0_0_40px_-10px_rgba(237,21,93,0.3)]", accent: "group-hover/card:bg-[#ed155d]" },
    { value: "40+", label: "Active Experts", icon: Users, glow: "hover:shadow-[0_0_40px_-10px_rgba(237,21,93,0.3)]", accent: "group-hover/card:bg-[#6e1fff]" },
    { value: "180-Days", label: "Service Guarantee", icon: Clock, glow: "hover:shadow-[0_0_40px_-10px_rgba(237,21,93,0.3)]", accent: "group-hover/card:bg-[#00e0d3]" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6" aria-labelledby="expertise-heading">
      <div className="flex flex-col md:flex-row gap-6 items-end mb-24">
        <div className="flex-1">
          <p id="expertise-subheading" className="text-[#ed155d] text-xs font-black tracking-[0.4em] uppercase mb-6">Technical Mastery</p>
          <h2 id="expertise-heading" className="text-5xl md:text-5xl font-black text-neutral-900 tracking-tighter leading-[0.9]">
            HIGH-QUALITY <span className="text-neutral-400">SERVICE.</span>
          </h2>
        </div>
        <div className="flex-1">
          <p className="text-xl text-neutral-600 font-light leading-relaxed">
            Our expertise comes from in-depth knowledge of appliances. We provide expert <strong>home appliances repair services</strong>, restoring your devices to like-new performance with precision and care.
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {expertiseItems.map((item, index) => (
          <div
            key={index}
            className="group bg-white p-12 rounded-[3rem] border border-neutral-100 shadow-sm hover:shadow-2xl hover:border-[#ed155d]/20 transition-all duration-500"
          >
            <div className="w-16 h-16 bg-[#ed155d]/5 rounded-2xl flex items-center justify-center text-[#ed155d] mb-8 group-hover:bg-[#ed155d] group-hover:text-white transition-all duration-500" aria-hidden="true">
              {React.cloneElement(item.icon, { role: 'img', 'aria-label': `${item.title} icon` })}
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900">{item.title}</h3>
            <p className="sr-only"> {item.description} This is part of our expert home appliances repair services. </p>
            <p className="text-neutral-600 font-light leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>



      {/* Ultra Premium Luxury Standards Section */}
      <div className="relative mt-20 rounded-[3rem] p-[1px] overflow-hidden group/container shadow-2xl">
        {/* Animated Gradient Border Layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#ed155d] via-[#6e1fff] to-[#00e0d3] opacity-30 group-hover/container:opacity-100 transition-opacity duration-1000 blur-xl" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#ed155d] via-[#6e1fff] to-[#00e0d3] opacity-50" />

        <div className="relative bg-[white] rounded-[3rem] p-8 sm:p-12 md:p-16 h-full overflow-hidden">
          {/* Noise texture overlay */}
          <div className="pointer-events-none absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05] mix-blend-screen" />

          {/* Header */}
          <div className="relative z-10 flex flex-col items-center mb-16 text-center">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#ed155d]" />
              <span className="text-[#ed155d]/80 text-xs font-semibold tracking-widest uppercase">The ohmie Standard</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-black px-4 max-w-2xl leading-tight">
              TRUSTED SERVICE <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ed155d] via-[#ed155d] to-[#ed155d]">FOR YOUR HOME</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
                {standards.map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={idx}
                      className={`relative flex flex-col items-center justify-center text-center 
                      bg-white/[0.03] backdrop-blur-xl 
                      rounded-2xl sm:rounded-3xl 
                      p-4 sm:p-6 lg:p-8 
                      border border-white/5 hover:border-white/20 
                      transition-all duration-300 
                      group/card hover:-translate-y-1 ${s.glow}`}
                    >
                      {/* Soft Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent 
                      opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 rounded-2xl sm:rounded-3xl" />

                      {/* Icon */}
                      <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 
                      rounded-xl sm:rounded-2xl 
                      bg-[#ed155d]/5 flex items-center justify-center 
                      mb-3 sm:mb-4 lg:mb-6 
                      transition-transform duration-300 
                      group-hover/card:scale-105 
                      border border-black/10 relative z-10">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 
                        text-[#ed155d]/70 group-hover/card:text-[#ed155d] transition-colors duration-300" />
                      </div>

                      {/* Value */}
                      <p className="text-2xl sm:text-3xl lg:text-5xl font-black text-black tracking-tight mb-2 sm:mb-3 relative z-10">
                        {s.value}
                      </p>

                      {/* Line */}
                      {/* <div className={`w-4 sm:w-6 h-[2px] bg-white/20 rounded-full mb-2 sm:mb-3 
                      group-hover/card:w-10 transition-all duration-300 relative z-10 ${s.accent}`} /> */}

                      {/* Label */}
                      <p className="text-neutral-500 text-[9px] sm:text-[10px] lg:text-[11px] 
                      font-semibold uppercase tracking-[0.18em] relative z-10">
                        {s.label}
                      </p>
                    </div>
                  );
                })}
              </div>
        </div>
      </div>

    </section>
  );
};

export default Features;
