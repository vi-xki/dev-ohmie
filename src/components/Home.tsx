import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import HeroCarousel from './HeroCarousel';
import FeaturedServices from './FeaturedServices';
import Features from './Features';
// import AIAdvisor from './components/AIAdvisor';
import Footer from './Footer';
import BookingModal from './BookingModal';
import ContactFAB from './ContactFAB';
import { login } from '../api/Users/axios';
import { setCookie, setCache, getCookie } from '../utils/storage';

import { mockLogin } from '@/utils/mockAuth';

import { Eye, EyeOff, Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRef } from "react";


const FEEDBACKS = [
  {
    name: "Saravanan",
    // role: "Verified Customer",
    text: "Booking was super easy and the technician arrived on time. Highly professional!",
    iconBg: "bg-[#ed155d]/10",
    iconColor: "text-[#ed155d]",
    borderHover: "hover:border-[#ed155d]/30",
  },
  {
    name: "Mani",
    // role: "Verified Customer",
    text: "Support team replied instantly and resolved my issue within minutes.",
    iconBg: "bg-[#6e1fff]/10",
    iconColor: "text-[#6e1fff]",
    borderHover: "hover:border-[#6e1fff]/30",
  },
  {
    name: "Priya",
    // role: "Verified Customer",
    text: "Loved the clean website design and easy navigation. Will use again!",
    iconBg: "bg-[#00e0d3]/10",
    iconColor: "text-[#00e0d3]",
    borderHover: "hover:border-[#00e0d3]/30",
  },
  {
    name: "Devaraj",
    // role: "Verified Customer",
    text: "Service was on time and professional. Highly recommend to friends!",
    iconBg: "bg-[#ed155d]/10",
    iconColor: "text-[#ed155d]",
    borderHover: "hover:border-[#ed155d]/30",
  },
  {
    name: "Elakkiya",
    // role: "Verified Customer",
    text: "Prompt and courteous staff. Booking confirmation was quick.",
    iconBg: "bg-[#6e1fff]/10",
    iconColor: "text-[#6e1fff]",
    borderHover: "hover:border-[#6e1fff]/30",
  },
  {
    name: "Arun",
    // role: "Verified Customer",
    text: "Easy to navigate and book. Very satisfied with the service.",
    iconBg: "bg-[#00e0d3]/10",
    iconColor: "text-[#00e0d3]",
    borderHover: "hover:border-[#00e0d3]/30",
  },
];

const Home: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'founder'>('home');
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  // Listen for showLoginPopup event from UserProfile
  useEffect(() => {
    const handler = () => setShowLoginPopup(true);
    window.addEventListener('showLoginPopup', handler);
    return () => window.removeEventListener('showLoginPopup', handler);
  }, []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // user profile ref for detecting outside clicks
  // useEffect(() => {
  //   // Check if user is already logged in
  //   const userSession = getCookie("user_session");
  //   const popupShownFlag = localStorage.getItem("loginPopupShown");

  //   if (!userSession && popupShownFlag !== "true") {
  //     // Only show popup if user is NOT logged in and flag is not set to "true"
  //     const timer = setTimeout(() => {
  //       setShowLoginPopup(true);
  //     }, 10000); // 10 seconds

  //     return () => clearTimeout(timer);
  //   }
  // }, []);

  // Listen for logout event to reset popup
  useEffect(() => {
    const handleLogout = () => {
      console.log('Logout event detected, resetting login popup flag');
      localStorage.setItem("loginPopupShown", "false");
      setShowLoginPopup(false);
      console.log('Logout detected - popup can show again');
    };

    const handleLogin = () => {
      localStorage.setItem("loginPopupShown", "true");
      console.log('Login detected - popup marked as shown');
    };

    window.addEventListener('userLoggedOut', handleLogout);
    window.addEventListener('userLoggedIn', handleLogin);

    return () => {
      window.removeEventListener('userLoggedOut', handleLogout);
      window.removeEventListener('userLoggedIn', handleLogin);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (currentPage !== 'home') return;

      const sections = ['home', 'services', 'choose', 'expertise', 'contact'];
      let current = 'home';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#/founder') {
        setCurrentPage('founder');
      } else if (window.location.hash) {
        // Handle section scrolling
        const id = window.location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          setTimeout(() => {
            const offset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
            });
            setActiveSection(id);
          }, 100);
        }
        setCurrentPage('home');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openBooking = () => setIsBookingOpen(true);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // const response = await login(email, password);
      const response = await mockLogin(email, password);

      if (response.success) {
        console.log("Login successful", response.data);

        // Mock user data - replace with actual response data
        const userData = {
          id: response.data?.id || 'user_' + Date.now(),
          name: response.data?.name || email.split('@')[0],
          email: response.data?.email || email,
          phone: response.data?.phone || '+91-XXXXXXXXX',
          role: response.data?.role || 'customer',
          profilePicture: response.data?.profilePicture,
          lastLogin: new Date().toISOString(),
          address: response.data?.address,
          bookingsCount: response.data?.bookingsCount || 0
        };

        // Save to cookies (expires in 7 days)
        setCookie('user_session', JSON.stringify(userData), 7);

        // Save to cache (expires in 2 hours)
        setCache('user_profile', userData, 120);

        // Also save in sessionStorage for immediate use
        sessionStorage.setItem('current_user', JSON.stringify(userData));

        setShowLoginPopup(false);

        // Force a re-render by triggering a storage event
        console.log('Dispatching userLoggedIn event...');
        window.dispatchEvent(new Event('userLoggedIn'));
      } else {
        console.log(response.message || "Login failed");
        alert(response.message || "Login failed");
      }
    } catch (error) {
      console.log("Something went wrong", error);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white selection:bg-[#ed155d] selection:text-white">
      {/* Professional Feedback & Warranty Section */}

      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onBook={openBooking}
      />

      <main>
        <section id="home" className="relative">
          <HeroCarousel onBook={openBooking} />
        </section>

        <div className="relative z-30 bg-white">
          <section id="services" className="py-24 md:py-12 pb-2">
            <FeaturedServices onBook={openBooking} />
          </section>

          <section id="expertise" className="py-24 md:py-12 pb-2">
            <Features />
          </section>
        </div>
      </main>

      {/* Login Popup */}
      {showLoginPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">

          <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl p-6 relative animate-fadeIn">

            <button
              onClick={() => {
                setShowLoginPopup(false);
                localStorage.setItem("loginPopupShown", "true");
              }}
              className="absolute top-3 right-3 text-gray-400 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-2 text-center">
              Welcome Back 👋
            </h2>
            <p className="text-gray-500 text-center mb-6">
              Login to continue your booking
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="text"
                placeholder="Email or Mobile"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#ed155d] outline-none"
              />

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#ed155d] outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#ed155d] transition"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#ed155d] text-white rounded-xl font-semibold hover:opacity-90 transition-all"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Feedback Section Above Footer */}
      <section className="w-full flex justify-center items-center py-8 px-4 bg-gradient-to-tr ">
        <div className="w-full bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <h2 className="text-[#ed155d] text-2xl font-bold mb-2 text-center">We Value Your Feedback</h2>
          <p className="text-neutral-700 text-center mb-4">Your experience matters to us! Please share your feedback or suggestions to help us improve our website and services.</p>
          <a
            href="https://wa.me/919500512992?text=Hello%2C%20I%20would%20like%20to%20share%20my%20feedback%20regarding%20your%20website%20and%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#ed155d] text-white font-bold px-8 py-3 rounded-full shadow hover:bg-pink-600 transition-all mb-6"
            onClick={e => {
              if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
                e.preventDefault();
                (window as any).gtag_report_conversion('https://wa.me/919500512992?text=Hello%2C%20I%20would%20like%20to%20share%20my%20feedback%20regarding%20your%20website%20and%20services.');
              }
            }}
          >
            Send Feedback on WhatsApp
          </a>

          {/* Professional Dummy Feedback Examples */}
          <div className="w-full mt-10">
            <div className="text-center mb-10">
              <span className="text-[#ed155d] font-bold tracking-wider text-sm uppercase">Testimonials</span>
              <h3 className="text-3xl font-bold text-neutral-900 mt-2">What Our Users Say</h3>
              <p className="text-neutral-500 mt-2 max-w-2xl mx-auto">Don't just take our word for it—hear from some of our satisfied customers about their experience with our services.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEEDBACKS.map((feedback, index) => (
                <div
                  key={index}
                  className={`relative bg-white border border-neutral-100 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${feedback.borderHover} flex flex-col`}
                >
                  <Quote className={`absolute top-6 right-6 w-10 h-10 opacity-5 group-hover:opacity-10 transition-opacity ${feedback.iconColor}`} />

                  <div className="flex space-x-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FFB800] text-[#FFB800]" />
                    ))}
                  </div>

                  <p className="text-neutral-600 text-[15px] leading-relaxed mb-6 flex-grow italic">
                    "{feedback.text}"
                  </p>

                  <div className="flex items-center mt-auto pt-5 border-t border-neutral-100/80">
                    <div className={`w-11 h-11 rounded-full flex flex-shrink-0 items-center justify-center font-bold text-sm mr-4 ${feedback.iconBg} ${feedback.iconColor}`}>
                      {feedback.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-neutral-900">{feedback.name}</h4>
                      {/* <p className="text-xs text-neutral-500 font-medium mt-0.5">{feedback.role}</p> */}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Warranty Inquiry Section */}
      {/* <div className="w-full mt-8 flex justify-center pb-10">
              <div className="w-full bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-2xl shadow-lg p-5 flex flex-col items-center">
                <svg className="w-10 h-10 text-white mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z" /></svg>
                <h3 className="text-white text-lg font-bold mb-1 text-center">Warranty & Service Inquiry</h3>
                <p className="text-white/90 text-sm mb-4 text-center">Have a question about your product or service warranty? Tap below for quick WhatsApp support.</p>
                <a
                  href="https://wa.me/919500512992?text=Hello%2C%20I%20have%20a%20question%20regarding%20the%20warranty%20for%20my%20product%20or%20service.%20Could%20you%20please%20provide%20details%20about%20the%20warranty%20coverage%20and%20process%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-xs text-center bg-white text-blue-600 font-bold px-6 py-3 rounded-full shadow hover:bg-cyan-50 transition-all text-base"
                  onClick={e => {
                    if (typeof window !== 'undefined' && window.gtag_report_conversion) {
                      e.preventDefault();
                      window.gtag_report_conversion('https://wa.me/919500512992?text=Hello%2C%20I%20have%20a%20question%20regarding%20the%20warranty%20for%20my%20product%20or%20service.%20Could%20you%20please%20provide%20details%20about%20the%20warranty%20coverage%20and%20process%3F');
                    }
                  }}
                >
                  Ask About Warranty on WhatsApp
                </a>
              </div>
            </div> */}

      <section id="contact">
        <Footer onFounderClick={() => setCurrentPage('founder')} />
      </section>

      <ContactFAB />
    </div>
  );
};

export default Home;
