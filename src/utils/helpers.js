/** Small shared helpers used across the app. */

/** Formats a number as Indian Rupees, e.g. 6800 -> "₹6,800". */
export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0);

/** Converts "2026-03-14" into a readable date like "14 Mar 2026". */
export const formatDate = (isoDate) => {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/** Returns today's date in YYYY-MM-DD form (for min attributes on date inputs). */
export const todayISO = () => new Date().toISOString().split('T')[0];

/**
 * Nights between two YYYY-MM-DD dates. Returns 0 when the range is invalid
 * (missing dates, or check-out on/before check-in).
 */
export const countNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diff = (end - start) / (1000 * 60 * 60 * 24);
  return diff > 0 ? Math.round(diff) : 0;
};

/**
 * Validates a stay: check-in must be today or later and check-out must be
 * after check-in. Returns an object with any error message, or nulls if valid.
 */
export const validateStay = (checkIn, checkOut) => {
  const today = todayISO();
  if (!checkIn || !checkOut) {
    return { error: 'Please choose both a check-in and a check-out date.' };
  }
  if (checkIn < today) {
    return { error: 'Check-in cannot be in the past. Please pick a date from today onwards.' };
  }
  if (checkOut <= checkIn) {
    return { error: 'Check-out must be at least one night after check-in.' };
  }
  return { error: null };
};
