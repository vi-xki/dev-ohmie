import React from "react";
import Logo from "../components/Logo";
import Footer from "../components/Footer";
import { useRouter } from "next/router";
import Head from "next/head";

interface FridgeRepairProps {
  onBook: () => void;
}

const FridgeRepair: React.FC<FridgeRepairProps> = ({ onBook }) => {
  const router = useRouter();

  const handleBack = () => {
    router.push("/");
  };

  const serviceHighlights = [
    "Multi-Door & Side-by-Side Specialists",
    "Inverter Compressor Diagnostics",
    "Precision Gas Refilling (R600a / R134a)",
    "Main PCB & Sensor Calibration",
    "Door Gasket & Cooling Seal Replacement",
    "180-Days Post-Service Warranty",
  ];

  return (
    <main className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white antialiased">
      <Head>
        <title>
          Refrigerator Repair Service in Coimbatore | Ohmie
        </title>
        <meta
          name="description"
          content="Refrigerator repair in Coimbatore with fast, certified service. Experts in inverter compressor repair, gas refilling, PCB restoration, and side-by-side fridge maintenance."
        />
        <link rel="canonical" href="https://ohmie.in/fridge-repair" />

         <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Refrigerator Repair Service in Coimbatore",
            serviceType: "Refrigerator repair and maintenance",
            provider: {
              "@type": "Organization",
              name: "Ohmie",
              url: "https://ohmie.in"
            },
            areaServed: {
              "@type": "City",
              name: "Coimbatore"
            },
            url: "https://ohmie.in/fridge-repair"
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
              Refrigerator Service
            </span>
          </div>

          <h1 className="text-3xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
             Refrigerator Repair<br />
            <span className="text-neutral-300">
              Experts in Coimbatore
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-neutral-500 font-light leading-relaxed max-w-2xl mb-6">
            Fast, professional refrigerator repair for all types of cooling
              systems â€“ double door, multi-door, and side-by-side. Certified
              technicians handle inverter compressors, gas leaks, PCB faults, and
              cooling inefficiencies.
          </p>

          <p className="text-lg text-neutral-600 max-w-xl">
             Same-day service with doorstep support across Coimbatore. Get your
              refrigerator fixed efficiently and reliably.
          </p>

        </div>
      </section>

      {/* Service Highlights */}
      <section className="pt-8 pb-24 bg-[#ed155d]/10 border-y border-neutral-100 px-6 -mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceHighlights.map((text, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-3xl border border-neutral-100 flex items-center gap-5 hover:border-[#ed155d]/40 transition"
            >
              <div className="w-10 h-10 rounded-full bg-[#ed155d]/10 flex items-center justify-center text-[#ed155d]">
                âœ“
              </div>
              <span className="font-bold">{text}</span>
            </div>
          ))}
        </div>
      </section>
 {/* SEO Sections */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Common Refrigerator Problems We Fix
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              Our experts repair all major refrigerator issues including low cooling,
              water leakage, compressor faults, gas leakage, unusual noise, and PCB failures.
              Fast diagnosis and reliable repair ensure your fridge works efficiently.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Multi-Door & Side-by-Side Fridge Repair
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              Ohmie provides professional repair services for double-door,
              multi-door, and side-by-side refrigerators. Our technicians handle
              sensor faults, compressor failures, and cooling inefficiencies for all brands.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Refrigerator Gas Refilling Service
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              Low cooling? Our precise gas refilling service restores proper
              pressure levels to ensure energy-efficient and consistent cooling
              performance for your refrigerator.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Book Refrigerator Repair in Coimbatore
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              Need fast fridge repair? Book a service with Ohmie and get certified
              technicians at your doorstep with quick response and reliable repair.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-neutral-900 text-white text-center">
        <h2 className="text-2xl md:text-6xl font-black tracking-tighter mb-8 uppercase">
          Trusted Refrigerator Repair in Coimbatore
        </h2>
        <p className="text-neutral-400 text-lg mb-12">
          Thousands of homes trust Ohmie for certified, fast, and professional
          refrigerator repair with 180-day service warranty.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="tel:+919500512992">
            <button className="border border-neutral-300 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ease-out hover:bg-transparent hover:scale-105 inline-flex items-center gap-2">
              Call Ohmie
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default FridgeRepair;




// import React from "react";
// import Logo from "../components/Logo";
// import Footer from "../components/Footer";
// import { useRouter } from "next/router";
// import Head from "next/head";
// // import Fridge from "../assets/images/Fridgecompressorrepair.png";

// // import Refrigerator from "../assets/images/Refrigeratorgasrefilling.png";
// // import PCB from "../assets/images/TechniciandiagnosingrefrigeratorPCB.png";



// interface FridgeRepairProps {
//   onBook: () => void;
// }

// const FridgeRepair: React.FC<FridgeRepairProps> = ({ onBook }) => {
//   const router = useRouter();

//   const handleBack = () => {
//     router.push("/");
//   };

//   const serviceHighlights = [
//     "Multi-Door & Side-by-Side Specialists",
//     "Inverter Compressor Diagnostics",
//     "Precision Gas Refilling (R600a / R134a)",
//     "Main PCB & Sensor Calibration",
//     "Door Gasket & Cooling Seal Replacement",
//     "180-Days Post-Service Warranty",
//   ];

//   return (
//     <main className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white antialiased">
//       <Head>
//         <title>
//           Refrigerator Repair Service in Coimbatore | 180-Days Warranty | Ohmie
//         </title>
//         <meta
//           name="description"
//           content="Refrigerator repair in Coimbatore with fast, certified service. Experts in inverter compressor repair, gas refilling, PCB restoration, and side-by-side fridge maintenance."
//         />

//         <link rel="canonical" href="https://ohmie.in/fridge-repair" />

//         {/* Video Schema */}
//         {/* <script type="application/ld+json">
//           {JSON.stringify({
//             "@context": "https://schema.org",
//             "@type": "VideoObject",
//             name: "Refrigerator Repair Service in Coimbatore",
//             description:
//               "Professional refrigerator repair including compressor service, gas refilling and PCB diagnostics by Ohmie technicians.",
//             thumbnailUrl: "https://ohmie.in/thumbnail.jpg",
//             uploadDate: "2025-02-01",
//             // contentUrl:
//             //   "https://www.youtube",
//             // embedUrl:
//             //   "https://www.youtube",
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
//                 Specialized Refrigerator Service
//               </span>
//             </div>

//             <h1 className="text-4xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
//               REFRIGERATION <br />
//               <span className="text-neutral-300">REPAIR EXPERTS.</span>
//             </h1>

//             <p className="text-xl md:text-2xl text-neutral-500 font-light leading-relaxed max-w-xl mb-12">
//               Professional refrigerator repair service in Coimbatore for inverter,
//               double-door, and side-by-side cooling systems. Certified specialists
//               handle compressor failures, gas leakage, PCB issues, and cooling
//               inefficiencies.
//             </p>

//           </div>

//           {/* Right Side (Image / Illustration) */}
//           <div className="hidden md:block">
//             {/* Add refrigerator repair image here */}
//           </div>

//         </div>
//       </section>

//       {/* Highlights */}
//       <section className="pt-8 pb-24 bg-[#ed155d]/10 border-y border-neutral-100 px-6 -mt-12">

//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {serviceHighlights.map((text, i) => (
//             <div
//               key={i}
//               className="bg-white p-8 rounded-3xl border border-neutral-100 flex items-center gap-5 hover:border-[#ed155d]/40 transition"
//             >
//               <div className="w-10 h-10 rounded-full bg-[#ed155d]/10 flex items-center justify-center text-[#ed155d]">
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
//           <h2 className="text-3xl md:text-5xl font-black mb-6">
//             Real Service. Real Results.
//           </h2>
//           <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
//             Our technicians use professional tools and certified processes
//             to ensure accurate cooling system restoration.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
//           <img
//             src={Fridge}
//             alt="Fridge compressor repair"
//             className="rounded-3xl h-80 w-full object-cover"
//           />
//           <img
//             src={Refrigerator}
//             alt="Refrigerator gas refilling"
//             className="rounded-3xl h-80 w-full object-cover"
//           />
//           <img
//             src={PCB}
//             alt="Technician diagnosing refrigerator PCB"
//             className="rounded-3xl h-80 w-full object-cover"
//           />
//         </div>
//       </section> */}

//       {/* Video Section */}
//       {/* <section className="py-24 px-6 bg-neutral-50">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-5xl font-black mb-6">
//             Watch Our Repair Process
//           </h2>
//           <p className="text-neutral-600 text-lg max-w-3xl mx-auto">
//             This video demonstrates our refrigerator diagnostic workflow â€”
//             including compressor inspection, gas pressure testing,
//             PCB calibration, and final cooling performance validation.
//           </p>
//         </div>

//         <div className="max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl">
//           <iframe
//             className="w-full h-full"
//             src="https://www.youtube"
//             title="Refrigerator Repair Service"
//             frameBorder="0"
//             allowFullScreen
//           ></iframe>
//         </div>
//       </section> */}

//       {/* CTA */}
//       <section className="py-24 px-6 bg-neutral-900 text-white text-center">
//         <h2 className="text-2xl md:text-6xl font-black mb-8 uppercase">
//           Reliable Refrigerator Repair. Guaranteed.
//         </h2>

//         <p className="text-neutral-400 text-lg mb-12">
//           6,000+ homes in Coimbatore trust Ohmie for fast, transparent,
//           and certified refrigerator repair services.
//         </p>

//         <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
//           <a href="tel:+919500512992">
//             <button className="border border-neutral-300 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ease-out hover:bg-transparent hover:scale-105  inline-flex items-center gap-2">
//               Call Ohmie.
//             </button>
//           </a>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// };

// export default FridgeRepair;
