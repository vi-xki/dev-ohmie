import { setCookie, setCache, getCookie, removeCookie, removeCache } from './storage';

// Dummy users for testing
export const dummyUsers = [
  {
    id: 'user_001',
    name: 'Pranesh Kumar',
    email: 'pranesh@ruki.com',
    phone: '+91-9876543210',
    role: 'customer' as const,
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pranesh',
    address: '123 Main Street, Bangalore, KA 560001',
    bookingsCount: 5,
    lastLogin: new Date().toISOString(),
  },
  {
    id: 'user_002',
    name: 'Admin User',
    email: 'admin@ruki.com',
    phone: '+91-9876543211',
    role: 'admin' as const,
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    address: '456 Admin Plaza, Bangalore, KA 560002',
    bookingsCount: 0,
    lastLogin: new Date().toISOString(),
  },
  {
    id: 'user_003',
    name: 'John Technician',
    email: 'tech@ruki.com',
    phone: '+91-9876543212',
    role: 'technician' as const,
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    address: '789 Service Center, Bangalore, KA 560003',
    bookingsCount: 45,
    lastLogin: new Date().toISOString(),
  },
];

/**
 * Simulate user login with dummy data
 * Use this for testing before connecting to backend
 * @param email - Email address
 * @param password - Password (any value works in test mode)
 */
export const mockLogin = (email: string, password: string) => {
  const user = dummyUsers.find(u => u.email === email);
  
  if (!user) {
    return {
      success: false,
      message: 'User not found. Try: pranesh@ruki.com, admin@ruki.com, or tech@ruki.com'
    };
  }

  // Save to cookies (expires in 7 days)
  setCookie('user_session', JSON.stringify(user), 7);

  // Save to cache (expires in 2 hours)
  setCache('user_profile', user, 120);

  // Save in sessionStorage
  sessionStorage.setItem('current_user', JSON.stringify(user));

  // Dispatch custom event
  window.dispatchEvent(new Event('userLoggedIn'));

  return {
    success: true,
    message: 'Login successful',
    data: user
  };
};

/**
 * Clear all user data (logout)
 */
export const mockLogout = () => {
  removeCookie('user_session');
  removeCache('user_profile');
  sessionStorage.removeItem('current_user');
  window.dispatchEvent(new Event('userLoggedOut'));
};

/**
 * Get current logged-in user
 */
export const getCurrentUser = () => {
  const sessionUser = sessionStorage.getItem('current_user');
  if (sessionUser) {
    return JSON.parse(sessionUser);
  }
  return null;
};

/**
 * Test: Login with first dummy user
 */
export const testLoginPranesh = () => {
  return mockLogin('pranesh@ruki.com', 'test123');
};

/**
 * Test: Login with admin user
 */
export const testLoginAdmin = () => {
  return mockLogin('admin@ruki.com', 'test123');
};

/**
 * Test: Login with technician user
 */
export const testLoginTechnician = () => {
  return mockLogin('tech@ruki.com', 'test123');
};
