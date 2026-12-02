import { useState, useEffect, useCallback } from 'react';

/**
 * A tiny hook that keeps a piece of state in sync with localStorage.
 * Used for the wishlist and demo bookings so they survive page reloads.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      // Corrupted or unavailable storage: fall back to the initial value.
      return initialValue;
    }
  });

  // Persist whenever the value changes.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage might be full or blocked (private mode); fail quietly.
    }
  }, [key, value]);

  // Convenience wrapper so components can call toggleX / addBooking directly.
  const update = useCallback((next) => {
    setValue((prev) => (typeof next === 'function' ? next(prev) : next));
  }, []);

  return [value, update];
}
