import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Search, Users, MapPin, AlertCircle } from 'lucide-react';
import { todayISO, validateStay } from '../utils/helpers';

/**
 * Search bar used on the homepage and explore page.
 * On submit it navigates to /explore with the search saved in localStorage
 * and the destination reflected in the URL.
 */
export default function SearchBar({
  destination,
  onDestinationChange,
  checkIn,
  onCheckInChange,
  checkOut,
  onCheckOutChange,
  guests,
  onGuestsChange,
  className = '',
  navigateOnSubmit = true,
}) {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate the date range before going anywhere.
    const { error: stayError } = validateStay(checkIn, checkOut);
    if (stayError) {
      setError(stayError);
      return;
    }
    setError(null);

    if (navigateOnSubmit) {
      navigate(`/explore?destination=${encodeURIComponent(destination || 'all')}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-forest-100 backdrop-blur ${className}`}
      aria-label="Property search"
    >
      {error && (
        <p
          role="alert"
          className="mb-3 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
        >
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </p>
      )}

      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_0.8fr_auto]">
        {/* Destination */}
        <div>
          <label className="label" htmlFor="sb-destination">
            Destination
          </label>
          <div className="relative">
            <MapPin size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest-400" />
            <input
              id="sb-destination"
              type="text"
              list="stay-destinations"
              value={destination}
              onChange={(e) => onDestinationChange(e.target.value)}
              placeholder="Where to?"
              className="field pl-10"
            />
            <datalist id="stay-destinations">
              {['Jaipur', 'Goa', 'Manali', 'Shimla', 'Udaipur', 'Rishikesh'].map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Check-in */}
        <div>
          <label className="label" htmlFor="sb-checkin">
            Check-in
          </label>
          <div className="relative">
            <CalendarDays size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest-400" />
            <input
              id="sb-checkin"
              type="date"
              min={todayISO()}
              value={checkIn}
              onChange={(e) => onCheckInChange(e.target.value)}
              className="field pl-10"
            />
          </div>
        </div>

        {/* Check-out */}
        <div>
          <label className="label" htmlFor="sb-checkout">
            Check-out
          </label>
          <div className="relative">
            <CalendarDays size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest-400" />
            <input
              id="sb-checkout"
              type="date"
              min={checkIn || todayISO()}
              value={checkOut}
              onChange={(e) => onCheckOutChange(e.target.value)}
              className="field pl-10"
            />
          </div>
        </div>

        {/* Guests */}
        <div>
          <label className="label" htmlFor="sb-guests">
            Guests
          </label>
          <div className="relative">
            <Users size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest-400" />
            <select
              id="sb-guests"
              value={guests}
              onChange={(e) => onGuestsChange(Number(e.target.value))}
              className="field appearance-none pl-10"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'guest' : 'guests'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-end">
          <button type="submit" className="btn-primary w-full md:w-auto">
            <Search size={16} />
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
