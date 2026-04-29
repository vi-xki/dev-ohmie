import React from "react";
import Logo from "../components/Logo";
import Footer from "../components/Footer";
import { useRouter } from "next/router";
import Head from "next/head";

interface WashingMachineRepairProps {
  onBook: () => void;
}

const WashingMachineRepair: React.FC<WashingMachineRepairProps> = () => {
  const router = useRouter();

  const handleBack = () => {
    router.push("/");
  };

  const highlights = [
    {
      title: "Front & Top Load Experts",
      desc: "Experienced technicians for all washing machine models."
    },
    {
      title: "PCB & Motor Diagnostics",
      desc: "Advanced troubleshooting for electronic and inverter systems."
    },
    {
      title: "Drum & Bearing Repair",
      desc: "Fix loud vibration, spinning issues and damaged drum components."
    },
    {
      title: "Doorstep Service",
      desc: "Fast washing machine repair anywhere in Coimbatore."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden selection:bg-[#ed155d] selection:text-white">

      <Head>
        <title>Washing Machine Repair in Coimbatore | Ohmie</title>

        <meta
          name="description"
          content="Professional washing machine repair in Coimbatore with fast 60-minute doorstep service. Experts in front load, top load, inverter motor repair and PCB diagnostics."
        />

        <link rel="canonical" href="https://ohmie.in/washing-machine-repair" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": "Washing Machine Repair Process",
            "description":
              "Professional washing machine repair including drum replacement, PCB repair and inverter motor calibration by Ohmie certified technicians.",
            "thumbnailUrl": "https://ohmie.in/thumbnail-wm.jpg",
            "uploadDate": "2025-02-01",
            "contentUrl": "https://ohmie.in/washing-machine-repair",
            "areaServed": "Coimbatore, India",
          })}
        </script>

      </Head>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-fit px-6">
        <div className="flex items-center bg-white/80 backdrop-blur-xl border border-neutral-200/60 py-2.5 px-5 rounded-full shadow-md">

          <div className="cursor-pointer" onClick={handleBack}>
            <Logo className="h-4" />
          </div>

          <div className="w-[1px] h-3.5 bg-neutral-200 mx-4"></div>

          <button
            onClick={handleBack}
            className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 hover:text-neutral-900"
          >
            Home
          </button>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 md:pt-40 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-left">

          <div className="inline-block px-4 py-1.5 rounded-full border border-[#ed155d]/20 bg-[#ed155d]/5 mb-8">
            <span className="text-[#ed155d] text-[10px] font-black uppercase tracking-[0.3em]">
              Washing Machine Specialists
            </span>
          </div>

          <h1 className="text-2xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            Washing Machine Repair <br />
            <span className="text-neutral-300">
              in Coimbatore
            </span>
          </h1>

          <p className="text-xl md:text-1xl text-neutral-500 font-light leading-relaxed max-w-2xl mb-6">
            Fast and professional washing machine repair for front load,
            top load and inverter washing machines. Our technicians diagnose
            and fix motor faults, PCB issues, drum damage and drainage problems.
          </p>

          <p className="text-lg text-neutral-600 max-w-xl">
            Same-day washing machine service with doorstep support
            within 60 minutes anywhere in Coimbatore.
          </p>

        </div>
      </section>

      {/* Benefits Grid */}
      <section className="pt-0 py-20 bg-neutral-50 border-y border-neutral-100 px-6">

        <div className="max-w-5xl mx-auto mb-14">
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter mb-4">
            Why Choose <span className="text-[#ed155d]">Ohmie.</span> Washing Machine Repair
          </h2>

          <p className="text-neutral-500 text-lg max-w-2xl">
            Our expert technicians provide reliable washing machine repair
            services with advanced diagnostics and long-lasting solutions.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {highlights.map((item, i) => (
            <div
              key={i}
              className="bg-[#ed155d]/10 p-10 rounded-[2.5rem] border border-neutral-100 shadow-sm hover:shadow-xl transition"
            >
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>

      </section>

      {/* SEO Section */}
      <section className="pt-0 py-24 px-6 bg-white">

        <div className="max-w-5xl mx-auto space-y-16">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Common Washing Machine Problems We Fix
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              Our technicians repair washing machines that are not spinning,
              not draining water, making loud noise, leaking water or
              failing to start. We quickly diagnose and restore
              your appliance performance.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Front Load Washing Machine Repair
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              We specialize in front load washing machine repair including
              drum alignment, bearing replacement, inverter motor issues
              and PCB diagnostics.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Top Load Washing Machine Service
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              Our technicians repair top load washing machines including
              agitator faults, drainage issues, motor failures and control board errors.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Book Washing Machine Repair in Coimbatore
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              Need quick washing machine repair? Book professional service
              with Ohmie and get expert technicians at your doorstep
              anywhere in Coimbatore.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="pt-0 py-20 px-6 text-center">

        <div className="max-w-3xl mx-auto">

          <h2 className="text-xl md:text-2xl font-black mb-6 uppercase tracking-tighter text-left">
            #1 Washing Machine Repair Experts in Coimbatore
          </h2>

          <p className="text-neutral-500 text-lg mb-10 text-left">
            Book trusted professionals for washing machine repair,
            drum replacement, inverter motor repair and PCB diagnostics.
            Fast and reliable doorstep service across Coimbatore.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:+919500512992">
              <button className="border border-neutral-300 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ease-out hover:bg-transparent hover:scale-105 inline-flex items-center gap-2">
                Call Ohmie
              </button>
            </a>
          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
};

export default WashingMachineRepair;

// import React from "react";
// import Logo from "../components/Logo";
// import Footer from "../components/Footer";
// import { useRouter } from "next/router";
// import Head from "next/head";

// // import drumrepair from "../assets/images/drumrepair.png";
// // import boardrepair from "../assets/images/boardrepair.png";

// interface WashingMachineRepairProps {
//   onBook: () => void;
// }

// const WashingMachineRepair: React.FC<WashingMachineRepairProps> = ({ onBook }) => {
//   const router = useRouter();

//   const handleBack = () => {
//     router.push("/");
//   };

//   const serviceHighlights = [
//     "Front & Top Load Specialists",
//     "PCB & Logic Board Repair",
//     "Drum & Bearing Replacement",
//     "Inverter Motor Calibration",
//     "180-Days Service Warranty",
//   ];

//   return (
//     <main className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white antialiased">
//       <Head>
//         <title>Professional Washing Machine Repair in Coimbatore | Ohmie</title>
//         <meta name="description" content="Book washing machine repair in Coimbatore with fast 60-minute doorstep service. Experts in front load, top load, inverter motor repair, drum replacement and PCB diagnostics." />

//         {/* Video Schema
//         <script type="application/ld+json">
//           {JSON.stringify({
//             "@context": "https://schema.org",
//             "@type": "VideoObject",
//             name: "Washing Machine Repair Process",
//             description:
//               "Professional washing machine repair including drum replacement, PCB repair and inverter motor calibration.",
//             thumbnailUrl: "https://ohmie.in/thumbnail-wm.jpg",
//             uploadDate: "2025-02-01",
//             // contentUrl: "https://www.youtube",
//             // embedUrl: "https://www.youtube",
//           })}
//         </script> */}
//       </Head>

//       {/* Navigation */}
//       <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-fit px-6">
//         <div className="flex items-center bg-white/80 backdrop-blur-xl border border-neutral-200/60 py-2.5 px-5 rounded-full shadow-md">
//           <div className="cursor-pointer" onClick={handleBack}>
//             <Logo className="h-4" />
//           </div>
//           <div className="w-[1px] h-3.5 bg-neutral-200 mx-4"></div>
//           <button
//             onClick={handleBack}
//             className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 hover:text-neutral-900"
//           >
//             Home
//           </button>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="relative pt-24 md:pt-40 pb-24 px-6">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

//           {/* Left Content */}
//           <div className="text-left">

//             <div className="inline-block px-4 py-1.5 rounded-full border border-[#ed155d]/20 bg-[#ed155d]/5 mb-8">
//               <span className="text-[#ed155d] text-[10px] font-black uppercase tracking-[0.3em]">
//                 Specialized Mechanical Unit
//               </span>
//             </div>

//             <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
//               Expert <br />
//               <span className="text-neutral-500">
//                 Washing Machine Repair
//               </span>.
//             </h1>

//             <p className="text-lg md:text-xl text-neutral-500 font-medium leading-relaxed max-w-xl mb-10">
//               Professional washing machine repair service in Coimbatore within 60 minutes,
//               backed by a 180-Days warranty. Experts in front load, top load and inverter systems.
//             </p>

//           </div>

//           {/* Right Side (Image / Illustration) */}
//           <div className="hidden md:block">
//             {/* Place washing machine image here */}
//           </div>

//         </div>
//       </section>

//       {/* Highlights */}
//       <section className="pt-8 pb-24 bg-[#ed155d]/10 border-y border-neutral-100 px-6 -mt-16">
//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {serviceHighlights.map((text, i) => (
//             <div key={i} className="bg-white p-8 rounded-3xl border border-neutral-100 flex items-center gap-5 hover:border-[#ed155d]/30 transition">
//               <div className="w-10 h-10 rounded-full bg-[#ed155d]/5 flex items-center justify-center text-[#ed155d]">
//                 âœ“
//               </div>
//               <span className="font-bold">{text}</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Image Gallery */}
//       {/* <section className="py-24 px-6 bg-white">
//         <div className="text-center mb-12">
//   <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
//     Repair Service In Action.
//   </h2>
//   <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
//     Our expert technicians diagnose, repair, and restore washing machines
//     using professional tools and genuine spare parts.
//   </p>
// </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
//           <img 
//           src={drumrepair}
//           alt="Washing machine drum repair" className="rounded-3xl h-80 w-full object-cover" />
//           <img 
//           src={boardrepair} 
//           alt="PCB board repair process" className="rounded-3xl h-80 w-full object-cover" />

//           <img 
//           src={boardrepair} 
//           alt="Inverter motor calibration" className="rounded-3xl h-80 w-full object-cover" />
//         </div>
//       </section> */}

//       {/* Video Section */}
//       {/* <section className="py-24 px-6 bg-neutral-50">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
//             Watch Our Repair Process.
//           </h2>
//           <p className="text-neutral-500 text-lg max-w-3xl mx-auto">
//             This video demonstrates our professional washing machine
//             repair workflow â€” including dismantling, PCB testing,
//             drum replacement and final performance validation.
//           </p>
//         </div>

//         <div className="max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl">
//           <iframe
//             className="w-full h-full"
//             src="https://www.youtube"
//             title="Washing Machine Repair"
//             frameBorder="0"
//             allowFullScreen
//           ></iframe>
//         </div>
//       </section> */}



//       {/* CTA */}
//       <section className="py-24 px-6 bg-neutral-900 text-white text-center">
//         <h2 className="text-2xl md:text-6xl font-black tracking-tighter mb-8 uppercase">
//           Fast & Reliable Washing Machine Repair.
//         </h2>

//         <p className="text-neutral-400 text-lg mb-12">
//           Trusted by thousands of homes for quick diagnosis, expert repair, and long-lasting solutions.
//         </p>

//         <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
//           {/* CTA Buttons */}
//           <div className="flex flex-wrap gap-4">
//             <a href="tel:+919500512992">
//               <button className="border border-neutral-300 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ease-out hover:bg-transparent hover:scale-105  inline-flex items-center gap-2">
//                 Call Ohmie.
//               </button>
//             </a>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// };

// export default WashingMachineRepair;
