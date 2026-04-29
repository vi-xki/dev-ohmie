
import React from 'react';

const WhyChooseUs: React.FC = () => {
  return (
    <section aria-labelledby="why-choose-us">

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Ohmie",
          "url": "https://www.ohmie.com",
          "logo": "https://www.ohmie.com/logo.png",
          "sameAs": ["https://www.instagram.com/ohmie_india/"],
          "makesOffer": {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Home Appliance Repair",
              "areaServed": "IN",
              "serviceType": "Home Appliance Repair"
            }
          }
        })}
      </script>


      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-end mb-24">
          <div className="flex-1">
            <p className="text-[#ed155d] text-xs font-black tracking-[0.4em] uppercase mb-6">The Ohmie Standard</p>
            <h2 id="why-choose-us" className="text-5xl md:text-6xl font-black text-neutral-900 tracking-tighter leading-[0.9]">
              Why <span className="text-neutral-400">Families</span> Trust <span className="text-[#ed155d]">Ohmie</span> for <span className="text-neutral-400">Home Appliance Repair Services</span>
            </h2>

          </div>
          <div className="flex-1">
            <p className="text-xl text-neutral-600 font-light leading-relaxed">
              We do more than fix appliances. Our expert <strong>home appliances repair services</strong> ensure your household runs smoothly, with trusted, reliable care for every family.
            </p>

          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="group bg-white p-12 rounded-[3rem] border border-neutral-100 shadow-sm hover:shadow-2xl hover:border-[#ed155d]/20 transition-all duration-500">
            <div className="w-16 h-16 bg-[#ed155d]/5 rounded-2xl flex items-center justify-center text-[#ed155d] mb-8 group-hover:bg-[#ed155d] group-hover:text-white transition-all">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" role="img" aria-label="Verified and secure service">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900">Trusted Verification</h3>
            <p className="text-neutral-500 font-light leading-relaxed">
              Every professional is rigorously background-checked and identity-verified to guarantee full security for your home.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group bg-white p-12 rounded-[3rem] border border-neutral-100 shadow-sm hover:shadow-2xl hover:border-[#ed155d]/20 transition-all duration-500">
            <div className="w-16 h-16 bg-[#ed155d]/5 rounded-2xl flex items-center justify-center text-[#ed155d] mb-8 group-hover:bg-[#ed155d] group-hover:text-white transition-all">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" role="img" aria-label="Total Flexibility">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-2xl font-bold mb-4 text-neutral-900">Total Flexibility</h4>
            <p className="text-neutral-500 font-light leading-relaxed">
              Life happens. Reschedule or cancel your appointment up to 2 hours in advance—no hidden fees, no hassle.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group bg-white p-12 rounded-[3rem] border border-neutral-100 shadow-sm hover:shadow-2xl hover:border-[#ed155d]/20 transition-all duration-500">
            <div className="w-16 h-16 bg-[#ed155d]/5 rounded-2xl flex items-center justify-center text-[#ed155d] mb-8 group-hover:bg-[#ed155d] group-hover:text-white transition-all">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" role="img" aria-label="Affordable Services">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="text-2xl font-bold mb-4 text-neutral-900">60-Minutes</h4>
            <p className="text-neutral-500 font-light leading-relaxed">
              Our proximity-based logistics ensure a certified expert can be at your door within minutes for urgent restoration.
            </p>
          </div>
        </div>

        {/* Impact Stat Row */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#ed155d] rounded-[3rem] p-12 flex items-center justify-between text-white overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2 opacity-80">Customer Loyalty</p>
              <h5 className="text-5xl font-black tracking-tighter">
                <span aria-hidden="true">3,000+</span>
                <span className="sr-only">Trusted customers across the country</span>
              </h5>
              <p className="text-lg font-light opacity-95">Trusted by families across the country.</p>
            </div>
            <div className="text-8xl font-black opacity-10 absolute -right-4 -bottom-6">TRUST</div>
          </div>
          <div className="bg-neutral-900 rounded-[3rem] p-12 flex items-center justify-between text-white overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2 opacity-80">Excellence Rating</p>
              <div className="flex items-center gap-4">
                <h5 className="text-5xl font-black tracking-tighter">4.7</h5>
                <div className="flex text-[#ed155d]">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-lg font-light opacity-95">Verified post-service reviews from homeowners.</p>
            </div>
            <div className="text-8xl font-black opacity-5 absolute -right-4 -bottom-6">RATING</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
