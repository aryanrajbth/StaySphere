import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../utils/useLocalStorage';
import { getPropertyById } from '../data/properties';

/**
 * AppContext holds all shared state:
 *  - wishlist: array of property ids, persisted in localStorage
 *  - bookings: array of demo bookings, persisted in localStorage
 *  - search: the last search (destination, dates, guests)
 *
 * Any page can read or update these through the useApp() hook.
 */
const AppContext = createContext(null);

const uid = () =>
  `bk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function AppProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage('staysphere-wishlist', []);
  const [bookings, setBookings] = useLocalStorage('staysphere-bookings', []);
  const [search, setSearch] = useLocalStorage('staysphere-search', {
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 2,
  });

  /** Adds or removes a property id from the wishlist. */
  const toggleWishlist = (propertyId) => {
    setWishlist((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const isWishlisted = (propertyId) => wishlist.includes(propertyId);

  /** Creates a demo booking record and returns it (used for the confirmation). */
  const addBooking = ({ propertyId, checkIn, checkOut, guests }) => {
    const property = getPropertyById(propertyId);
    if (!property) return null;

    const nights = Math.round(
      (new Date(`${checkOut}T00:00:00`) - new Date(`${checkIn}T00:00:00`)) /
        (1000 * 60 * 60 * 24)
    );
    const totalPrice = nights * property.price;

    const booking = {
      id: uid(),
      propertyId,
      checkIn,
      checkOut,
      guests,
      nights,
      totalPrice,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [booking, ...prev]);
    return booking;
  };

  /** Cancels a demo booking (kept in the list with a "cancelled" status). */
  const cancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  };

  const value = useMemo(
    () => ({
      wishlist,
      toggleWishlist,
      isWishlisted,
      bookings,
      addBooking,
      cancelBooking,
      search,
      setSearch,
    }),
    [wishlist, bookings, search]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/** Hook for pages to access shared app state. */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
