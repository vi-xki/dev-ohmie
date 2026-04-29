import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Phone, MessageCircle } from 'lucide-react';

declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => void;
  }
}

const ContactFAB: React.FC = () => {
  const [isFabOpen, setIsFabOpen] = useState(false);
  const [scrollRotation, setScrollRotation] = useState(0);
  const fabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      
      // Auto-open menu only when scrolled past 200px
      if (scrolled > 200) {
        setIsFabOpen(true);
      } else {
        setIsFabOpen(false);
      }
      
      // Calculate rotation (0 to 360 between 0 and 1000px scroll)
      const rotation = (scrolled / 1000) * 360;
      setScrollRotation(rotation);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (fabRef.current && !fabRef.current.contains(event.target as Node)) {
        setIsFabOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={fabRef}
      className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[60] flex flex-col items-end gap-2 sm:gap-4"
    >
      <AnimatePresence>
        {isFabOpen && (
          <>
            {/* WhatsApp */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium bg-white/80 backdrop-blur-md shadow-lg rounded-full text-gray-800">
                WhatsApp
              </span>

              <a
                href="https://wa.me/919500512992?text=Hello, I am interested in your services."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-all flex-shrink-0"
                onClick={() => {
                  if (typeof window !== 'undefined' && window.gtag_report_conversion) {
                    window.gtag_report_conversion('https://wa.me/919500512992?text=Hello, I am interested in your services.');
                  }
                }}
              >
                <MessageCircle size={20} className="sm:w-6 sm:h-6" />
              </a>
            </motion.div>

            {/* Call */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium bg-white/80 backdrop-blur-md shadow-lg rounded-full text-gray-800">
                Call Us
              </span>

              <a
                href="tel:+919500512992"
                className="w-10 h-10 sm:w-12 sm:h-12 bg-[#ed155d] text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-all flex-shrink-0"
                // onClick={e => {
                //   if (typeof window !== 'undefined' && window.gtag_report_conversion) {
                //     e.preventDefault();
                //     window.gtag_report_conversion('https://ohmie.in/thank-you');
                //   }
                // }}
              >
                <Phone size={20} className="sm:w-6 sm:h-6" />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsFabOpen(!isFabOpen)}
        style={{ rotate: `${scrollRotation}deg` }}
        className="relative w-12 h-12 sm:w-12 sm:h-12 rounded-2xl 
       bg-gradient-to-tr from-[#ed155d] to-pink-500 
       shadow-[0_10px_30px_rgba(237,21,93,0.4)]
       flex items-center justify-center 
       backdrop-blur-xl border border-white/20 flex-shrink-0"
      >
        <motion.div
          animate={{ rotate: isFabOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Plus size={22} className="text-white sm:w-6 sm:h-6" />
        </motion.div>
      </motion.button>
    </div>
  );
};

export default ContactFAB;
