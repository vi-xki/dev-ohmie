import React from "react";
import Logo from "../components/Logo";
import Footer from "../components/Footer";
import { useRouter } from "next/router";
import Head from "next/head"; coilcleaning
import coilcleaning from "../assets/images/antibacterialwash.png";
// import refillingprocess from "../assets/images/refillingprocess.png";
// import compressordiagnostics from "../assets/images/compressordiagnostics.png";
interface ACRepairProps {
  onBack: () => void;
  onBook: () => void;
}

const ACRepair: React.FC<ACRepairProps> = ({ onBook }) => {
  const router = useRouter();

  const handleBack = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden selection:bg-[#ed155d] selection:text-white">

      <Head>
        <title>AC Repair Service in Coimbatore | Expert AC Technicians | Ohmie.</title>
        <meta
          name="description" content="Fast AC repair in Coimbatore within 60 minutes. Certified technicians for split AC, window AC, gas refilling and installation. Book professional AC service with Ohmie today."
        />
        <link rel="canonical" href="https://ohmie.in/ac-repair" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "AC Repair Service in Coimbatore",
            "serviceType": "AC repair and maintenance",
            "provider": {
              "@type": "Organization",
              "name": "Ohmie",
              "url": "https://ohmie.in"
            },
            "areaServed": "Coimbatore, India",
            "url": "https://ohmie.in/ac-repair"
          })}
        </script>

        {/* Video Schema */}
        {/* <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "AC Repair Service in Coimbatore",
            description:
              "Professional AC repair process including gas pressure testing, coil cleaning and compressor diagnostics.",
            thumbnailUrl: "https://ohmie.in/thumbnail-ac.jpg",
            uploadDate: "2025-02-01",
            // contentUrl: "https://www.youtube",
            // embedUrl: "https://www.youtube",
          })}
        </script> */}

      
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
              AC Service in Coimbatore
            </span>
          </div>

          <h1 className="text-3xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            AC Repair Service <br />
            <span className="text-neutral-300">in Coimbatore</span>
          </h1>

          <p className="text-xl md:text-2xl text-neutral-500 font-light leading-relaxed max-w-2xl mb-6">
            Fast and professional AC repair for split AC, window AC, and inverter AC.
            Our certified technicians diagnose and fix cooling issues, gas leaks,
            compressor problems, and electrical faults.
          </p>

          <p className="text-lg text-neutral-600 max-w-xl">
            Same-day AC service with doorstep support in as little as 60 minutes anywhere in Coimbatore.
          </p>

        </div>
      </section>

      {/* Benefits Grid */}
      <section className="pt-0 py-20 bg-neutral-50 border-y border-neutral-100 px-6">

        <div className="max-w-5xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
            Why Choose <span className="text-[#ed155d]">Ohmie.</span> for AC Repair in Coimbatore
          </h2>

          <p className="text-neutral-500 text-lg max-w-2xl">
            We provide fast, reliable, and professional AC repair services with
            certified technicians and advanced diagnostics to keep your cooling
            system running efficiently.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Certified AC Technicians",
              desc: "Experienced and background-verified professionals trained to repair split, window, and inverter AC units."
            },
            {
              title: "Doorstep Service",
              desc: "Quick response across Coimbatore with technicians reaching your home in as little as 60 minutes."
            },
            {
              title: "Advanced AC Diagnostics",
              desc: "Complete inspection including gas pressure testing, PCB diagnostics, and compressor performance checks."
            },
            {
              title: "180-Day Service Warranty",
              desc: "All repairs are backed by our service assurance warranty for peace of mind."
            }
          ].map((item, i) => (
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

      {/* SEO Keyword Sections */}
      <section className="pt-0 py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">

          <div>
            <h2 className="text-3xl font-bold mb-4">
              Common AC Problems We Fix
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              Our technicians repair all major air conditioner problems including
              low cooling, water leakage, gas leakage, compressor faults,
              unusual noise and electrical issues. We diagnose problems quickly
              and restore your AC performance.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">
              Split AC Repair in Coimbatore
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              Ohmie provides professional split AC repair services across
              Coimbatore. Our technicians handle PCB issues, compressor failures,
              sensor faults and cooling inefficiencies in all major AC brands.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">
              AC Gas Refilling Service
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              If your air conditioner is not cooling properly, it may require
              refrigerant refilling. Our AC gas refilling service ensures proper
              pressure levels for efficient cooling and energy savings.
            </p>
          </div>



          <div>
            <h2 className="text-3xl font-bold mb-4">
              Book AC Repair in Coimbatore
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl">
              Need fast AC repair in Coimbatore? Book a service with Ohmie today
              and get professional technicians at your doorstep with quick
              response and reliable service.
            </p>
          </div>

        </div>
      </section>

      {/* Image Gallery */}
      {/* <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
            Service In Action.
          </h2>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
            Our AC technicians perform detailed inspection, coil cleaning,
            gas refilling and compressor diagnostics using industry-grade tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <img 
          src={coilcleaning}
          alt="AC coil cleaning service in coimbatore" 
          className="rounded-3xl h-80 w-full object-cover"
           />
          <img 
          src={refillingprocess} 
          alt="AC gas refilling process" 
          className="rounded-3xl h-80 w-full object-cover" />

          <img 
          src={compressordiagnostics} 
          alt="AC compressor diagnostics" className="rounded-3xl h-80 w-full object-cover" />
        </div>
      </section> */}

      {/* Video Section */}
      {/* <section className="py-24 px-6 bg-neutral-50">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
            Watch Our Repair Process.
          </h2>
          <p className="text-neutral-500 text-lg max-w-3xl mx-auto">
            This video demonstrates our complete AC diagnostic workflow â€”
            including gas pressure testing, condenser cleaning,
            compressor performance analysis and final cooling calibration.
          </p>
        </div>

        <div className="max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl">
          <iframe
            className="w-full h-full"
            src="https://www.youtube"
            title="AC Repair Service"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </section> */}

      {/* CTA */}
      <section className="pt-0 pb-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-1xl md:text-2xl font-black mb-6 uppercase tracking-tighter text-left">
            #1 AC Service & AC Repair Experts in Coimbatore
          </h2>

          <p className="text-neutral-500 text-lg mb-10 text-left">
            Book trusted professionals for AC service in Coimbatore,
            gas refill, deep cleaning, including AC repair and AC installation. Our certified technicians
            provide fast, reliable doorstep service across Coimbatore to keep your AC
            running efficiently all year round.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:+919500512992">
              <button className="border border-neutral-300 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ease-out hover:bg-transparent hover:scale-105  inline-flex items-center gap-2">
                Call Ohmie.
              </button>
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ACRepair;
