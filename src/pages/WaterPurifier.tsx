import React, { useEffect } from 'react';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import { useRouter } from 'next/router';

interface WaterPurifierProps {
  onBook: () => void;
}

const WaterPurifier: React.FC<WaterPurifierProps> = ({ onBook }) => {
  const router = useRouter();

  useEffect(() => {
    // window.scrollTo(0, 0); // Handled by ScrollToTop
    document.title = "RO Water Purifier Service & Filter Replacement | Ohmie Premium";
  }, []);

  const handleBack = () => router.push("/");

  const filtrationStages = [
    { step: "01", title: "Sediment Filtration", desc: "Removing macro-particles and turbidity using high-density spun cartridges." },
    { step: "02", title: "Activated Carbon", desc: "Eliminating chlorine, organic compounds, and unpleasant odors for neutral taste." },
    { step: "03", title: "RO Membrane Scan", desc: "Checking the molecular semi-permeable membrane for TDS rejection efficiency." },
    { step: "04", title: "UV/UF Sterilization", desc: "Using 254nm ultraviolet light to neutralize 99.9% of microbial pathogens." },
    { step: "05", title: "Alkaline Balancing", desc: "Infusing essential minerals and adjusting pH levels for optimal hydration." }
  ];

  return (
    <main role="main" className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white antialiased">

      {/* Dynamic Navigation */}
      <nav className="fixed top-6 left-0 right-0 z-[100] px-6 flex justify-center">
        <div className="flex items-center bg-white/70 backdrop-blur-2xl border border-neutral-200/50 py-2 px-6 rounded-full shadow-lg">
          <div className="cursor-pointer" onClick={handleBack}>
            <Logo className="h-4" />
          </div>
          <div className="w-[1px] h-4 bg-neutral-200 mx-5"></div>
          <button
            onClick={handleBack}
            className="text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-colors"
          >
            Return
          </button>
        </div>
      </nav>

      {/* Fluid Hero Section */}
      <section className="relative pt-24 md:pt-48 pb-24 px-6 overflow-hidden">
        {/* Abstract Liquid Shape */}
        <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[80%] bg-[#ed155d]/5 rounded-full blur-[120px] -z-10 rotate-12"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-left">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-neutral-900 text-white mb-8">
              <span className="w-2 h-2 rounded-full bg-[#ed155d] animate-pulse"></span>
              <span className="text-[9px] font-black uppercase tracking-[0.3em]">Advanced Hydration Tech</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-8">
              MOLECULAR <br />
              <span className="text-[#ed155d]">PURITY.</span>
            </h1>

            <p className="text-xl md:text-2xl text-neutral-500 font-light leading-relaxed max-w-xl mb-12">
              Expert <strong>RO Service</strong> and <strong>water purifier repair</strong>. We restore your systemâ€™s filtration integrity to ensure 100% safe, mineral-rich drinking water.
            </p>

            <div className="flex flex-wrap gap-6">
              <button
                onClick={onBook}
                className="px-12 py-6 bg-[#ed155d] text-white rounded-full font-black text-lg shadow-2xl shadow-[#ed155d]/30 hover:scale-[1.05] transition-all"
              >
                Book Purity Test
              </button>
              <div className="flex flex-col justify-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">Response Time</span>
                <span className="text-lg font-black text-neutral-900">Under 90 Mins</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative z-10 bg-white p-10 rounded-[3rem] border border-neutral-100 shadow-2xl">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <p className="text-[#ed155d] text-xs font-black uppercase tracking-widest mb-2">TDS Analysis</p>
                  <p className="text-4xl font-black">Pre-Service</p>
                </div>
                <p className="text-5xl font-black text-neutral-200">350+</p>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#ed155d] transition-all duration-1000" style={{ width: `${100 - (i * 20)}%` }}></div>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-neutral-500 font-medium">Certified filtration engineers using calibrated digital TDS meters for precision diagnostics.</p>
            </div>
            {/* Decorative circles */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-neutral-100 rounded-full -z-10 animate-bounce"></div>
          </div>
        </div>
      </section>


      {/* Expertise Summary */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-10 uppercase">Hassle-Free Maintenance.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div className="p-10 rounded-[2.5rem] bg-neutral-50 border border-neutral-100">
              <h4 className="text-2xl font-bold mb-4">Original Spares</h4>
              <p className="text-neutral-500 font-medium">Only authentic, food-grade components and high-rejection membranes are used for your safety.</p>
            </div>
            <div className="p-10 rounded-[2.5rem] bg-neutral-50 border border-neutral-100">
              <h4 className="text-2xl font-bold mb-4">180-Days Warranty</h4>
              <p className="text-neutral-500 font-medium">Comprehensive service protection ensuring your water quality remains consistent long after our visit.</p>
            </div>
          </div>

          <div className="mt-20">
            <button
              onClick={onBook}
              className="px-16 py-6 bg-neutral-900 text-white rounded-2xl font-black text-xl hover:bg-[#ed155d] transition-all shadow-xl"
            >
              Start Service Now
            </button>
            <p className="mt-6 text-neutral-400 font-bold uppercase tracking-widest text-[10px]">Trusted by 4,000+ Coimbatore Households</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default WaterPurifier;
