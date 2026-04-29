import React, { useEffect } from 'react';
import Logo from './Logo';
import { useRouter } from 'next/router';
import Head from "next/head";

const FounderPage: React.FC = () => {
  const router = useRouter();
  const onBack = () => router.push("/");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden relative selection:bg-[#ed155d] selection:text-white">
      <Head>
        <title>Meet Pranesh K K - Co-Founder of Ohmie.</title>
        <meta name="description" content="Pranesh K K is the co-founder of Ohmie, leading the vision for elite home appliance restoration and master technical care." />
        <link rel="canonical" href="https://ohmie.in/founder" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="profile" />
        <meta property="og:title" content="Pranesh K K | Making Home Life Better" />
        <meta property="og:description" content="Redefining home appliance care through engineering excellence and a concierge-led service framework." />
        <meta property="og:url" content="https://ohmie.in/founder" />
        <meta property="og:image" content="https://ohmie.in/og-founder.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Pranesh K K",
            "jobTitle": "Co-founder",
            "worksFor": {
              "@type": "Organization",
              "name": "Ohmie"
            },
            "url": "https://ohmie.in/founder",
            "sameAs": [
              "https://www.linkedin.com/in/pranesh-k-k"
            ],
            "description": "Pranesh K K is the co-founder of Ohmie, dedicated to bringing reliable, high-quality services that genuinely improve everyday life for households."
          })}
        </script>
      </Head>

      {/* Refined Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-fit px-6">
        <div className="flex items-center bg-white/80 backdrop-blur-xl border border-neutral-200/60 py-2.5 px-5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all">
          <div className="cursor-pointer" onClick={onBack}>
            <Logo className="h-4" light={false} />
          </div>
          <div className="w-[1px] h-3.5 bg-neutral-200 mx-4"></div>
          <button
            onClick={onBack}
            className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 hover:text-neutral-900 transition-colors"
          >
            Back
          </button>
        </div>
      </nav>

      <main className="relative pt-24 pb-16 px-6 max-w-5xl mx-auto">
        {/* Subtle Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-5%] right-[-2%] w-[30%] h-[30%] bg-[#ed155d]/5 rounded-full blur-[80px]"></div>
        </div>

        {/* Compact Header Section */}
        <div className="relative z-10 mb-12">
          <div className="inline-block px-3 py-1 rounded-full border border-[#ed155d]/10 bg-[#ed155d]/5 mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <span className="text-[#ed155d] text-[9px] font-black uppercase tracking-[0.25em]">Co-Founder</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-5xl md:text-4xl font-black tracking-tight leading-none text-neutral-900 animate-in fade-in slide-in-from-bottom-4 duration-700">
              PRANESH <span className="text-neutral-400">K K.</span>
            </h1>
            <p className="text-sm md:text-base text-neutral-500 font-medium max-w-xs leading-snug animate-in fade-in duration-700 delay-200">
              Leading the blend of reliable service and engineering excellence at <span className="text-[#ed155d] font-bold">Ohmie.</span>
            </p>
          </div>
        </div>

        {/* Core Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-black text-neutral-900 tracking-tight leading-tight mb-4">
              Bringing <span className="text-[#ed155d]">Harmony</span> <br /> Back to Your Home..
            </h2>
            <div className="w-12 h-1 bg-[#ed155d] rounded-full"></div>
          </div>

          <div className="md:col-span-8 space-y-6 text-base md:text-lg text-neutral-600 font-normal leading-relaxed">
            <p className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300">
              <span className="text-neutral-900 font-bold">Ohmie</span> was co-founded by Pranesh K K to bridge the gap between technical complexity and effortless home living. His approach is rooted in transparency, reliability, and the belief that home service is a craft.
            </p>
            <p className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-400 text-neutral-500">
              Under his vision, Ohmie has moved beyond traditional repair models to a concierge-led framework, ensuring every homeowner experiences consistent, high-standard technical care without the friction of conventional service industries.
            </p>

            {/* <section className="mt-16 relative z-10">
          <div className="p-2 md:p-12 rounded-3xl bg-neutral-50 border border-neutral-100 relative overflow-hidden">
             <div className="relative z-10">
               <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-neutral-400 mb-6">Founding Philosophy</h3>
               <blockquote className="text-xl md:text-2xl font-medium text-neutral-800 italic leading-relaxed max-w-3xl">
                 "Our goal isn't just to fix appliances; it's to restore the rhythm of the home. We believe technical precision and premium service should never be mutually exclusive."
               </blockquote>
               <p className="mt-6 text-xs font-bold text-[#ed155d] uppercase tracking-widest">â€” Pranesh K K</p>
             </div>
             
             <div className="absolute top-0 right-0 p-4 opacity-[0.03] select-none pointer-events-none">
               <Logo className="h-32" />
             </div>
          </div>
        </section> */}


            <div className="pt-6 flex flex-wrap items-center gap-4 animate-in fade-in duration-700 delay-500">
              <a
                href="https://www.linkedin.com/in/pranesh-k-k"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white hover:bg-[#ed155d] transition-all duration-300 text-sm shadow-lg shadow-neutral-900/10"
              >
                <span className="font-bold">Connect on LinkedIn</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-20 pt-8 border-t border-neutral-100 w-full flex flex-col md:flex-row justify-between items-center gap-4 opacity-50">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400">Leadership & Vision</p>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400">Â© 2026 OHMIE SERVICES PVT LTD</p>
        </div>
      </main>
    </div>
  );
};

export default FounderPage;
