// Cookie Management
export const setCookie = (name: string, value: string, days: number = 7) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  const cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/`;
  document.cookie = cookieString;
};

export const getCookie = (name: string): string | null => {
  const nameEQ = encodeURIComponent(name) + "=";
  const cookies = document.cookie.split(';');
  
  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.indexOf(nameEQ) === 0) {
      return decodeURIComponent(cookie.substring(nameEQ.length));
    }
  }
  return null;
};

export const removeCookie = (name: string) => {
  setCookie(name, "", -1);
};

// LocalStorage Cache Management
export const setCache = (key: string, value: any, expirationMinutes: number = 60) => {
  const item = {
    value: value,
    expiration: Date.now() + expirationMinutes * 60 * 1000
  };
  localStorage.setItem(key, JSON.stringify(item));
};

export const getCache = (key: string): any | null => {
  const item = localStorage.getItem(key);
  if (!item) return null;
  
  try {
    const parsed = JSON.parse(item);
    
    // Check if expired
    if (parsed.expiration && Date.now() > parsed.expiration) {
      localStorage.removeItem(key);
      return null;
    }
    
    return parsed.value;
  } catch {
    return null;
  }
};

export const removeCache = (key: string) => {
  localStorage.removeItem(key);
};

export const clearAllCache = () => {
  localStorage.clear();
};

// SessionStorage for temporary data
export const setSessionData = (key: string, value: any) => {
  sessionStorage.setItem(key, JSON.stringify(value));
};

export const getSessionData = (key: string): any | null => {
  const item = sessionStorage.getItem(key);
  return item ? JSON.parse(item) : null;
};

export const removeSessionData = (key: string) => {
  sessionStorage.removeItem(key);
};
