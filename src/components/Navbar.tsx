import React, { useState, useEffect } from 'react';
import Logo from './Logo';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onBook: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, onBook }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Expertise', id: 'expertise' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    // Check if we are on the home page
    if (window.location.pathname !== '/') {
      // If not on home, navigate to home with hash
      window.location.href = `/#${id}`;
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      // Use scrollIntoView with an offset logic if needed, or rely on CSS scroll-padding
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-fit px-4">
        <div className={`
          flex items-center transition-all duration-500 rounded-full border
          ${isScrolled
            ? 'bg-white/90 backdrop-blur-xl border-neutral-200 shadow-2xl py-1.5 px-2.5'
            : 'bg-black/20 backdrop-blur-md border-white/10 py-2 px-3 shadow-xl'
          }
        `}>
          {/* Branding Area */}
          <div className="px-3 cursor-pointer" onClick={() => scrollTo('home')}>
            <Logo className="h-5" light={!isScrolled} />
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center gap-1 mx-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`
                  px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300
                  ${activeSection === item.id
                    ? (isScrolled ? 'bg-neutral-900 text-white shadow-lg' : 'bg-white text-black')
                    : (isScrolled ? 'text-neutral-500 hover:text-neutral-900' : 'text-white/60 hover:text-white')
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop Navigation Items */}
          {/* <div className="hidden md:flex items-center gap-1 mx-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`
                  px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300
                  ${activeSection === item.id
                    ? (isScrolled ? 'bg-neutral-900 text-white shadow-lg' : 'bg-white text-black')
                    : (isScrolled ? 'text-neutral-500 hover:text-neutral-900' : 'text-white/60 hover:text-white')
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </div> */}
          {/* Mobile Hamburger/Close Trigger */}
          {/* <button
            className="md:hidden p-2 ml-auto mr-2 text-current focus:outline-none"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            <div className={`w-7 h-7 flex flex-col justify-center items-center gap-1.5 transition-all duration-300 ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
              <span className={`block w-7 h-0.5 bg-current rounded transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-7 h-0.5 bg-current rounded transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-7 h-0.5 bg-current rounded transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
            
          </button> */}

          <button
            className="md:hidden p-2 ml-auto mr-2 text-current focus:outline-none"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            <div className={`w-5 h-5 flex flex-col justify-center gap-1.5 ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
              <span className="w-full h-0.5 bg-current rounded-full"></span>
              <span className="w-3/4 h-0.5 bg-current rounded-full self-end"></span>
            </div>
          </button>
          {/* Action Button */}
          <button
            onClick={onBook}
            className="px-6 py-2.5 bg-[#ed155d] text-white rounded-full text-[12px] font-black uppercase tracking-widest shadow-xl shadow-[#ed155d]/20 hover:bg-[#c9124e] hover:scale-105 transition-all ml-2"
          >
            Book Now
          </button>
        </div>
      </nav>
      {/* Overlay for Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}
      {/* Dropdown Menu attached to pill navbar */}
      <div
        className={`md:hidden fixed left-1/2 z-[101] w-[65vw] max-w-xl -translate-x-1/2 mt-[calc(3.5rem+0.5rem)] transition-transform duration-500 ${isMobileMenuOpen ? 'scale-y-100 opacity-75 pointer-events-auto' : 'scale-y-95 opacity-0 pointer-events-none'}`}
        style={{transformOrigin: 'top center', paddingTop: '30px'}}
      >
        <div className={`${isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-2xl py-2 px-4'
            : 'bg-black/20 backdrop-blur-md py-2 px-4 shadow-xl' } shadow-2xl flex flex-col items-center px-6 pt-4 pb-7 ${!isMobileMenuOpen ? 'rounded-full' : 'rounded-b-2xl'}`}>
          {/* Nav Items */}
          
          <div className="flex flex-col gap-3 w-full mt-2 mb-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setIsMobileMenuOpen(false); scrollTo(item.id); }}
                className={`${isScrolled ? 'text-neutral-900' : 'text-white'} text-base font-semibold rounded-xl py-3 w-full hover:bg-[#ed155d]/20 hover:text-[#ed155d] transition-colors focus:outline-none`}
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          {/* Book Now Button */}
          {/* <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onBook();
            }}
            className="w-full py-3 bg-[#ed155d] text-white rounded-2xl text-lg font-bold shadow-lg hover:bg-[#c9124e] transition-all focus:outline-none"
          >
            Book Now
          </button> */}
        </div>
      </div>
    </>
  );
};

export default Navbar;
