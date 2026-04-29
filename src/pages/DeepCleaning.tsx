import React from "react";
import Logo from "../components/Logo";
import Footer from "../components/Footer";
import { useRouter } from "next/router";
import Head from "next/head";

interface DeepCleaningProps {
  onBook: () => void;
}

const DeepCleaning: React.FC<DeepCleaningProps> = () => {
  const router = useRouter();

  const handleBack = () => {
    router.push("/");
  };

  const highlights = [
    {
      title: "Bathroom Sanitization",
      desc: "Complete cleaning and disinfection of bathrooms, tiles and fittings."
    },
    {
      title: "Kitchen Deep Cleaning",
      desc: "Removal of grease, oil buildup and bacteria from kitchen surfaces."
    },
    {
      title: "AC Coil Cleaning",
      desc: "Professional AC coil cleaning to remove dust, mold and bacteria."
    },
    {
      title: "Washing Machine Cleaning",
      desc: "Deep drum cleaning to remove sludge, odor and detergent buildup."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden selection:bg-[#ed155d] selection:text-white">

      <Head>
        <title>Home Deep Cleaning Service in Coimbatore | Ohmie</title>

        <meta
          name="description"
          content="Professional home deep cleaning service in Coimbatore. Complete cleaning for bathrooms, kitchens, AC units and washing machines to remove bacteria and dirt."
        />

        <link rel="canonical" href="https://ohmie.in/deep-cleaning"/>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Home Deep Cleaning Service in Coimbatore",
            serviceType: "Residential deep cleaning and sanitation service",
            provider: {
              "@type": "Organization",
              name: "Ohmie",
              url: "https://ohmie.in"
            },
            areaServed: {
              "@type": "City",
              name: "Coimbatore"
            },
            url: "https://ohmie.in/deep-cleaning"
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
              Professional Hygiene Cleaning
            </span>
          </div>

          <h1 className="text-3xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            Deep Cleaning Service <br />
            <span className="text-neutral-300">
              in Coimbatore
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-neutral-500 font-light leading-relaxed max-w-2xl mb-6">
            Professional deep cleaning service designed to remove hidden dirt,
            bacteria and grime from every corner of your home.
          </p>

          <p className="text-lg text-neutral-600 max-w-xl">
            Our trained technicians provide safe and effective cleaning
            solutions to keep your home fresh, hygienic and comfortable.
          </p>

        </div>
      </section>

      {/* Benefits Grid */}
      <section className="pt-0 py-20 bg-neutral-50 border-y border-neutral-100 px-6">

        <div className="max-w-5xl mx-auto mb-14">
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter mb-4">
            Why Choose <span className="text-[#ed155d]">Ohmie.</span> Deep Cleaning
          </h2>

          <p className="text-neutral-500 text-lg max-w-2xl">
            Our professional cleaning specialists use safe techniques
            and advanced equipment to deliver a hygienic home environment.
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

      {/* SEO Content Section */}
      <section className="pt-0 py-24 px-6 bg-white">

        <div className="max-w-5xl mx-auto space-y-16">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Complete Home Deep Cleaning
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              Our full house deep cleaning service removes dust,
              bacteria and hidden dirt from floors, furniture,
              kitchens and bathrooms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Bathroom Deep Cleaning Service
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              We disinfect bathroom tiles, washbasins,
              showers and toilet surfaces to remove stains,
              mold and harmful bacteria.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Kitchen Deep Cleaning
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              Our technicians remove grease, oil buildup
              and stubborn stains from kitchen counters,
              cabinets and cooking areas.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Book Deep Cleaning Service in Coimbatore
            </h2>

            <p className="text-neutral-600 text-lg max-w-3xl">
              Looking for reliable home deep cleaning in Coimbatore?
              Contact Ohmie today to schedule professional cleaning
              for a healthier living space.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="pt-0 py-20 px-6 text-center">

        <div className="max-w-3xl mx-auto">

          <h2 className="text-xl md:text-2xl font-black mb-6 uppercase tracking-tighter text-left">
            Professional Deep Cleaning for Your Home
          </h2>

          <p className="text-neutral-500 text-lg mb-10 text-left">
            Get expert deep cleaning services for bathrooms,
            kitchens and home appliances. Book a professional
            cleaning service in Coimbatore today.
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

export default DeepCleaning;

// import React from "react";
// import Logo from "../components/Logo";
// import Footer from "../components/Footer";
// import { useRouter } from "next/router";
// import Head from "next/head";
// // import drumcleaning from "../assets/images/drumcleaning.png";
// // import Innerremoval from "../assets/images/Innerremoval.png";
// // import antibacterialwash from "../assets/images/antibacterialwash.png";

// interface DeepCleaningProps {
//   onBook: () => void;
// }

// const DeepCleaning: React.FC<DeepCleaningProps> = ({ onBook }) => {
//   const router = useRouter();

//   const handleBack = () => {
//     router.push("/");
//   };

//   const serviceHighlights = [
//     "Bathroom Sanitization & Cleaning",
//     "Complete Drum Descaling",
//     "Inner Tub Sludge Removal",
//     "Filter & Drain Cleaning",
//     "AC Coil Cleaning & Mold Prevention",
//     "Washing Machine Deep Cleaning",
//     "Complete Home Deep Cleaning"
//   ];

//   return (
//     <main className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white antialiased">
//       <Head>
//         <title>
//           Full House Deep Cleaning Service in Coimbatore | Ohmie
//         </title>

//         <meta
//   name="description"
//   content="Home cleaning service in Coimbatore. Professional full house deep cleaning removing bacteria, dirt, odor, and grime from kitchens, bathrooms, and living spaces."
// />

//         {/* Video Schema */}
//         {/* <script type="application/ld+json">
//           {JSON.stringify({
//             "@context": "https://schema.org",
//             "@type": "VideoObject",
//             name: "Washing Machine Deep Cleaning Process",
//             description:
//               "Professional drum descaling, sludge removal and antibacterial washing machine cleaning service by Ohmie technicians.",
//             thumbnailUrl: "https://ohmie.in/thumbnail-deepclean.jpg",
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

//       {/* Hero */}
//      <section className="relative pt-24 md:pt-40 pb-24 px-6">
//   <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

//     {/* Left Content */}
//     <div className="text-left">

//       <div className="inline-block px-4 py-1.5 rounded-full border border-[#ed155d]/20 bg-[#ed155d]/5 mb-8">
//         <span className="text-[#ed155d] text-[10px] font-black uppercase tracking-[0.3em]">
//           Deep Hygiene Cleaning
//         </span>
//       </div>

//       <h1 className="text-3xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
//         DEEP CLEANING <br />
//         <span className="text-neutral-300">FOR YOUR HOME.</span>
//       </h1>

//       <p className="text-xl md:text-2xl text-neutral-500 font-light leading-relaxed max-w-xl mb-12">
//         Professional deep cleaning services designed to remove hidden dirt,
//   bacteria, and grime from every corner of your home.  
//   Our trained specialists ensure a hygienic, fresh, and comfortable
//   living space for you and your family.
//       </p>

//     </div>

//     {/* Right Side (Image / Illustration) */}
//     <div className="hidden md:block">
//       {/* Add cleaning service image here */}
//     </div>

//   </div>
// </section>
//       {/* Highlights */}
//       <section className="pt-8 pb-24 bg-[#ed155d]/10 border-y border-neutral-100 px-6">
//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {serviceHighlights.map((text, i) => (
//             <div
//               key={i}
//               className="bg-white p-8 rounded-3xl border border-neutral-100 flex items-center gap-5 hover:border-[#ed155d]/30 transition"
//             >
//               <div className="w-10 h-10 rounded-full bg-[#ed155d]/5 flex items-center justify-center text-[#ed155d]">
//                 âœ“
//               </div>
//               <span className="font-bold">{text}</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Image Gallery - Same UI Style */}
//       {/* <section className="py-24 px-6 bg-white">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
//             Service In Action.
//           </h2>
//           <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
//             Professional deep cleaning performed using safe chemical treatment
//             and precision dismantling techniques.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
//           <img
//             src={drumcleaning}
//             alt="Washing machine drum cleaning"
//             className="rounded-3xl h-80 w-full object-cover"
//           />
//           <img
//             src={Innerremoval}
//             alt="Inner tub sludge removal"
//             className="rounded-3xl h-80 w-full object-cover"
//           />
//           <img
//             src={antibacterialwash} 
//             alt="Washing machine antibacterial wash"
//             className="rounded-3xl h-80 w-full object-cover"
//           />
//         </div>
//       </section> */}

//       {/* Video Section - Same UI */}
//       {/* <section className="py-24 px-6 bg-neutral-50">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
//             Watch Our Deep Cleaning Process.
//           </h2>
//           <p className="text-neutral-500 text-lg max-w-3xl mx-auto">
//             This video demonstrates our complete washing machine deep cleaning
//             workflow â€” including dismantling, drum descaling, sludge removal,
//             antibacterial chemical wash and final hygiene validation.
//           </p>
//         </div>

//         <div className="max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl">
//           <iframe
//             className="w-full h-full"
//             src="https://www.youtube"
//             title="Washing Machine Deep Cleaning"
//             frameBorder="0"
//             allowFullScreen
//           ></iframe>
//         </div>
//       </section> */}

//       {/* CTA */}
//       <section className="py-24 px-6 bg-neutral-900 text-white text-center">
//          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 uppercase">
//     Deep Cleaning For Healthier Homes.
//   </h2>

//   <p className="text-neutral-400 text-lg mb-12">
//     Expert cleaning services that remove dirt, bacteria, and buildup
//     from your home appliances.
//   </p>

//         <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
//       <a href="tel:+">
//         <button className="border border-neutral-300 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ease-out hover:bg-transparent hover:scale-105  inline-flex items-center gap-2">
//           Call Ohmie.
//         </button>
//         </a>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// };

// export default DeepCleaning;
