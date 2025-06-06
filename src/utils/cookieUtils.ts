import Cookies from 'js-cookie';

// Cookie utility functions
const WATCHLIST_COOKIE_NAME = 'drama-blossom-watchlist';
const COOKIE_CONSENT_KEY = 'drama-blossom-cookie-consent';
const COOKIE_EXPIRY_DAYS = 365; // 1 year

export const hasCookieConsent = (): boolean => {
  return localStorage.getItem(COOKIE_CONSENT_KEY) === 'true';
};

export const getWatchlistFromCookie = (): Set<number> => {
  if (!hasCookieConsent()) {
    return new Set();
  }

  try {
    const watchlistData = Cookies.get(WATCHLIST_COOKIE_NAME);
    if (!watchlistData) return new Set();
    
    const parsedData = JSON.parse(watchlistData);
    return new Set(Array.isArray(parsedData) ? parsedData : []);
  } catch (error) {
    console.error('Error parsing watchlist cookie:', error);
    return new Set();
  }
};

export const saveWatchlistToCookie = (watchlist: Set<number>): void => {
  if (!hasCookieConsent()) {
    console.warn('Cookie consent not given. Watchlist not saved.');
    return;
  }

  try {
    const watchlistArray = Array.from(watchlist);
    Cookies.set(WATCHLIST_COOKIE_NAME, JSON.stringify(watchlistArray), {
      expires: COOKIE_EXPIRY_DAYS,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    });
  } catch (error) {
    console.error('Error saving watchlist to cookie:', error);
  }
};

export const clearWatchlistCookie = (): void => {
  Cookies.remove(WATCHLIST_COOKIE_NAME);
}; 