import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, Settings, ChevronDown } from 'lucide-react';
import { getCookie, getCache, removeCache, removeCookie, setCache } from '../utils/storage';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin' | 'technician';
  profilePicture?: string;
  lastLogin?: string;
  address?: string;
  bookingsCount?: number;
}

interface UserProfileProps {
  onLoginPopup?: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onLoginPopup }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load user data from cache/cookie
  useEffect(() => {
    const loadUserData = () => {
      setLoading(true);

      // Try to get from cache first
      const cachedData = getCache('user_profile');
      if (cachedData) {
        setUserData(cachedData);
        setLoading(false);
        return;
      }

      // Try to get from cookie
      const cookieData = getCookie('user_session');
      if (cookieData) {
        try {
          const parsedData = JSON.parse(cookieData);
          setUserData(parsedData);
          // Refresh cache
          setCache('user_profile', parsedData, 120);
        } catch {
          console.error('Failed to parse cookie data');
        }
      }
      setLoading(false);
    };

    loadUserData();

    // Listen for login event
    const handleLoginEvent = () => {
      console.log('Login event detected, reloading user data...');
      loadUserData();
    };

    window.addEventListener('userLoggedIn', handleLoginEvent);

    // Listen for logout event
    const handleLogoutEvent = () => {
      console.log('Logout event detected');
      setUserData(null);
    };

    window.addEventListener('userLoggedOut', handleLogoutEvent);

    return () => {
      window.removeEventListener('userLoggedIn', handleLoginEvent);
      window.removeEventListener('userLoggedOut', handleLogoutEvent);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.setItem("loginPopupShown", "false");
    removeCookie('user_session');
    removeCache('user_profile');
    setUserData(null);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Always show profile button
  return (
    <div
      ref={containerRef}
      className="fixed top-4 left-4 z-50 sm:top-6 sm:left-6"
    >
      {/* Main Profile Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          if (!userData && onLoginPopup) {
            onLoginPopup();
            return;
          }
          toggleDropdown();
        }}
        className="relative group"
      >
        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-[#ed155d] to-pink-500 rounded-full shadow-lg hover:shadow-xl transition-all backdrop-blur-md border border-white/20">
          {/* Avatar */}
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0">
            {userData && userData.profilePicture ? (
              <img
                src={userData.profilePicture}
                alt={userData.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <User size={16} className="text-white sm:w-[18px] sm:h-[18px]" />
            )}
          </div>

          {/* User Name - Hidden on mobile to save space */}
          <span className="text-white font-semibold text-xs sm:text-sm hidden sm:inline whitespace-nowrap">
            {userData ? userData.name.split(' ')[0] : 'Profile'}
          </span>

          {/* Dropdown Arrow */}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0"
          >
            <ChevronDown size={14} className="text-white sm:w-4 sm:h-4" />
          </motion.div>
        </div>

        {/* Hover animation effect */}
        <div className="absolute inset-0 rounded-full bg-white/10 group-hover:bg-white/20 transition-all" />
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && userData && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 sm:mt-3 left-0 w-screen sm:w-80 max-w-sm sm:max-w-none -left-4 sm:left-0 sm:-translate-x-0 bg-white rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl border border-gray-200 max-h-[80vh] overflow-y-auto"
          >
            {/* Profile Header */}
            <div className="bg-gradient-to-r from-[#ed155d] to-pink-500 p-3 sm:p-4 text-white">
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  {userData.profilePicture ? (
                    <img
                      src={userData.profilePicture}
                      alt={userData.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <User size={20} className="sm:w-6 sm:h-6" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs sm:text-sm truncate">{userData.name}</p>
                  <p className="text-xs text-white/80 capitalize">{userData.role}</p>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="p-3 sm:p-4 space-y-2.5 sm:space-y-3 bg-white">
              {/* Email */}
              <motion.div
                whileHover={{ paddingLeft: 8 }}
                className="transition-all"
              >
                <p className="text-xs text-gray-500 font-semibold">EMAIL</p>
                <p className="text-xs sm:text-sm text-gray-800 font-medium break-all">{userData.email}</p>
              </motion.div>

              {/* Phone */}
              <motion.div
                whileHover={{ paddingLeft: 8 }}
                className="transition-all"
              >
                <p className="text-xs text-gray-500 font-semibold">PHONE</p>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">{userData.phone}</p>
              </motion.div>

              {/* Address */}
              {userData.address && (
                <motion.div
                  whileHover={{ paddingLeft: 8 }}
                  className="transition-all"
                >
                  <p className="text-xs text-gray-500 font-semibold">ADDRESS</p>
                  <p className="text-xs sm:text-sm text-gray-800 font-medium line-clamp-2">{userData.address}</p>
                </motion.div>
              )}

              {/* Last Login */}
              {userData.lastLogin && (
                <motion.div
                  whileHover={{ paddingLeft: 8 }}
                  className="transition-all"
                >
                  <p className="text-xs text-gray-500 font-semibold">LAST LOGIN</p>
                  <p className="text-xs sm:text-sm text-gray-800 font-medium">
                    {new Date(userData.lastLogin).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </motion.div>
              )}

              {/* Bookings Count */}
              {userData.bookingsCount !== undefined && (
                <motion.div
                  whileHover={{ paddingLeft: 8 }}
                  className="transition-all"
                >
                  <p className="text-xs text-gray-500 font-semibold">TOTAL BOOKINGS</p>
                  <p className="text-xs sm:text-sm text-gray-800 font-medium">{userData.bookingsCount}</p>
                </motion.div>
              )}
            </div>

            {/* Actions */}
            <div className="border-t border-gray-200 p-2 sm:p-3 space-y-1.5 sm:space-y-2 bg-gray-50">
              <motion.button
                whileHover={{ backgroundColor: '#f3f4f6' }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-gray-700 font-medium text-xs sm:text-sm rounded-lg transition-colors hover:bg-gray-100"
              >
                <Settings size={16} className="sm:w-[18px] sm:h-[18px] flex-shrink-0" />
                <span>Settings</span>
              </motion.button>

              <motion.button
                whileHover={{ backgroundColor: '#fee2e2' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-red-600 font-medium text-xs sm:text-sm rounded-lg transition-colors hover:bg-red-50"
              >
                <LogOut size={16} className="sm:w-[18px] sm:h-[18px] flex-shrink-0" />
                <span>Logout</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserProfile;
