import React, { useState } from 'react';
import Logo from './Logo';
import Link from "next/link";
import { register } from '../api/Users/axios';

interface FooterProps {
  onFounderClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onFounderClick }) => {

  const [number, setMobilenumber] = useState('');



  return (
    <footer className="bg-neutral-50 pt-24 pb-12 border-t border-neutral-200">

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Ohmie",
          "url": "https://www.ohmie.com",
          "logo": "https://www.ohmie.com/logo.png",
          "sameAs": [
            "https://www.instagram.com/ohmie_india/",

          ]
        })}
      </script>


      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Logo className="h-8 mb-6" />
            <p className="text-neutral-600 font-medium leading-relaxed mb-6">
             Ohmie provides trusted home appliance repair services including AC,
  washing machine, and refrigerator repairs with certified technicians
  and fast doorstep support.
            </p>
            <div className="flex gap-4">

              <a
                href="https://www.instagram.com/ohmie_india/"
                aria-label="Follow us on Instagram"
                className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center 
                hover:border-[#ed155d] hover:text-[#ed155d] 
                transition-all text-neutral-600 
                focus:outline-none focus:ring-2 focus:ring-[#ed155d]"
                target="_blank"
              >
                <i className="fa-brands fa-instagram text-lg"></i>
              </a>

              <a
                href="https://www.linkedin.com/in/ohmie-india-8a4a843ab/"
                aria-label="Follow us on LinkedIn"
                className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center 
              hover:border-[#0A66C2] hover:text-[#0A66C2] 
              transition-all text-neutral-600 
              focus:outline-none focus:ring-2 focus:ring-[#0A66C2]"
              target="_blank"
              >
                <i className="fa-brands fa-linkedin-in text-lg"></i>
              </a>


              {/* https://www.linkedin.com/in/ohmie-india-8a4a843ab/ */}

              {/* <a href="#" aria-label="Follow us on Facebook" className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-white hover:border-[#ed155d] hover:text-[#ed155d] transition-all text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#ed155d]">
                FB
              </a> */}
            </div>
          </div>

          

          <div>
            <h3 className="font-black mb-6 text-neutral-900 uppercase tracking-widest text-xs">
              Services
            </h3>
            <ul className="space-y-4 text-neutral-600 text-sm font-semibold">
              <li> <Link href="/washing-machine-repair" className="hover:text-[#ed155d] transition-colors focus:outline-none">Washing Machine repair </Link> </li>
              <li> <Link href="/deep-cleaning" className="hover:text-[#ed155d] transition-colors focus:outline-none">Home Cleaning </Link></li>
              <li> <Link href="/fridge-repair" className="hover:text-[#ed155d] transition-colors focus:outline-none">Fridge Repair </Link> </li>
              <li> <Link href="/ac-repair" className="hover:text-[#ed155d] transition-colors focus:outline-none">AC Repair </Link></li>
              
            </ul>
          </div>

          <div>
            <h3 className="font-black mb-6 text-neutral-900 uppercase tracking-widest text-xs">Newsletter</h3>
            <p className="text-neutral-600 text-sm font-medium mb-6">Join our inner circle for exclusive updates and design inspiration.</p>
            <div className="relative">
              <label htmlFor="footer-email" className="sr-only">Email Address</label>
              <input
                id="footer-email"
                type="tel"
                placeholder="mobile number"
                value={"+91 9500512992"}
                onChange={(e) => setMobilenumber(e.target.value)}
                className="w-full bg-white border border-neutral-300 rounded-full px-6 py-3 text-sm focus:outline-none focus:border-[#ed155d] transition-all text-neutral-900 placeholder:text-neutral-500"
              />
              <button
                className="absolute right-1.5 top-1.5 bg-[#ed155d] text-white px-5 py-1.5 rounded-full text-xs font-bold hover:bg-[#c9124e] transition-all focus:outline-none focus:ring-2 focus:ring-[#ed155d]"
                aria-label="Subscribe to newsletter"
                onClick={e => {
                  if (typeof window !== 'undefined' && window.gtag_report_conversion) {
                    e.preventDefault();
                    window.gtag_report_conversion('https://wa.me/919500512992?text=Hi');
                  } else {
                    window.open('https://wa.me/919500512992?text=Hi', '_blank');
                  }
                }}
              >
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-neutral-200 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-neutral-500 font-bold tracking-widest uppercase">
          <p>Â© 2026 OHMIE TECHNOLOGIES. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="hover:text-neutral-900 focus:outline-none">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-neutral-900 focus:outline-none">Terms of Service</Link>
            <Link href="/accessibility" className="hover:text-neutral-900 focus:outline-none">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

