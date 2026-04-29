import React from "react";
import Head from "next/head";
import Link from "next/link";
import Logo from "../components/Logo";
import Footer from "../components/Footer";

export default function WashingMachineDeepCleaning() {

  const highlights = [
    {
  title: "Complete Drum Deep Cleaning",
  desc: "Thorough cleaning of inner and outer drum to eliminate dirt, lint buildup and harmful bacteria."
},
    {
      title: "Gasket & Filter Sanitization",
      desc: "Thorough cleaning of rubber gasket, lint filters and hidden mold-prone areas."
    },
    {
  title: "Fast Doorstep Service",
  desc: "Get expert washing machine deep cleaning at your home with quick response across Coimbatore."
},
    {
  title: "Same-Day Cleaning Service",
  desc: "Book washing machine deep cleaning in Coimbatore with fast same-day doorstep service."
}
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden">

      <Head>
        <title>Washing Machine Deep Cleaning in Coimbatore | Ohmie</title>

        <meta
          name="description"
          content="Professional washing machine deep cleaning in Coimbatore. Remove dirt, mold, bad smell and bacteria with expert doorstep service in 60 minutes."
        />

        <link rel="canonical" href="https://ohmie.in/washing-machine-deep-cleaning" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Washing Machine Deep Cleaning",
            "description":
              "Professional washing machine deep cleaning including drum cleaning, mold removal, odor treatment and full sanitization.",
            "areaServed": "Coimbatore, India",
            "provider": {
              "@type": "Organization",
              "name": "Ohmie"
            }
          })}
        </script>
      </Head>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] px-6">
        <div className="flex items-center bg-white/80 backdrop-blur-xl border py-2.5 px-5 rounded-full shadow-md">

          <Link href="/">
            <div className="cursor-pointer">
              <Logo className="h-4" />
            </div>
          </Link>

          <div className="w-[1px] h-3.5 bg-neutral-200 mx-4"></div>

          <Link href="/">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 hover:text-neutral-900 cursor-pointer">
              Home
            </span>
          </Link>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 md:pt-40 pb-24 px-6">
        <div className="max-w-5xl mx-auto">

          <div className="inline-block px-4 py-1.5 rounded-full border border-[#ed155d]/20 bg-[#ed155d]/5 mb-8">
            <span className="text-[#ed155d] text-[10px] font-black uppercase tracking-[0.3em]">
              Deep Cleaning Specialists
            </span>
          </div>

          <h1 className="text-3xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            Washing Machine <br />
            <span className="text-neutral-300">
              Deep Cleaning in Coimbatore
            </span>
          </h1>

          <p className="text-lg text-neutral-500 max-w-2xl mb-6">
            Remove hidden dirt, detergent residue, mold and bacteria from your
            washing machine with our professional deep cleaning service.
          </p>

          <p className="text-lg text-neutral-600 max-w-xl">
            Get hygienic, odor-free laundry with expert doorstep cleaning
            service within 60 minutes across Coimbatore.
          </p>

        </div>
      </section>

      {/* Benefits */}
       <section className="pt-0 py-20 bg-neutral-50 border-y border-neutral-100 px-6">
        <div className="max-w-5xl mx-auto mb-14">
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter mb-4">
            Why Choose <span className="text-[#ed155d]">Ohmie.</span> Deep Cleaning
          </h2>

          <p className="text-neutral-500 text-lg max-w-2xl">
            We provide professional washing machine deep cleaning using
            advanced tools and safe anti-bacterial solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {highlights.map((item, i) => (
            <div key={i} className="bg-[#ed155d]/10 p-10 rounded-3xl">
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Content */}
      <section className="pt-0 py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Why Washing Machine Deep Cleaning is Important
            </h2>
            <p className="text-neutral-600">
              Over time, washing machines accumulate detergent residue, lint, hard water deposits, and moisture inside hidden components like the drum, rubber gasket, and internal pipes. This buildup creates the perfect environment for bacteria, mold, and foul odors.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Is Your Washing Machine Dirty Inside?
            </h2>
            <p className="text-neutral-600">
              If you notice bad smells, marks on clothes, or dirt buildup inside your machine, itâ€™s time to book a professional deep cleaning for better performance and hygiene.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="pt-0 py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-2xl font-black mb-6">
            Book Deep Cleaning Today
          </h2>

          <p className="text-neutral-500 mb-10">
            Get rid of dirt, bacteria and odor with expert cleaning service.
          </p>

          <a href="tel:+9500512992">
            <button className="border px-8 py-4 rounded-lg font-semibold hover:scale-105 transition">
              Call Ohmie
            </button>
          </a>

        </div>
      </section>

      <Footer />
    </div>
  );
}
