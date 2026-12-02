import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CalendarDays,
  Users,
  Moon,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { SafeImage } from '../components/PropertyCard';
import { EmptyState } from '../components/UI';
import { getPropertyById } from '../data/properties';
import { useApp } from '../context/AppContext';
import { formatINR, formatDate } from '../utils/helpers';

/** My Bookings page: lists, confirms and cancels demo bookings. */
export default function BookingsPage() {
  const { bookings, cancelBooking } = useApp();
  const [confirmCancelId, setConfirmCancelId] = useState(null);

  if (bookings.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">My Bookings</h1>
        <div className="mt-10">
          <EmptyState
            icon={CalendarCheck}
            title="No bookings yet"
            description="When you book a stay it will be saved here as a demonstration booking — stored locally in this browser, with no real payment involved."
            action={
              <Link to="/explore" className="btn-primary mt-2">
                Find a stay
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">My Bookings</h1>
      <p className="mt-2 flex items-center gap-2 text-sm text-forest-600">
        <AlertTriangle size={15} className="text-terracotta-500" />
        These are demonstration bookings saved locally in your browser — no real reservations or payments.
      </p>

      <div className="mt-8 space-y-5">
        {bookings.map((b, i) => {
          const property = getPropertyById(b.propertyId);
          if (!property) return null;
          const cancelled = b.status === 'cancelled';

          return (
            <article
              key={b.id}
              style={{ animationDelay: `${i * 50}ms` }}
              className={`card animate-fade-up p-5 ${cancelled ? 'opacity-70' : ''}`}
            >
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link to={`/property/${property.id}`} className="sm:w-56 shrink-0">
                  <SafeImage
                    src={property.gallery[0]}
                    alt={property.title}
                    className="h-40 w-full rounded-xl object-cover sm:h-full"
                  />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <Link to={`/property/${property.id}`}>
                        <h2 className="font-display text-lg font-semibold text-forest-950 hover:underline">
                          {property.title}
                        </h2>
                      </Link>
                      <p className="text-sm text-forest-600">
                        {property.area}, {property.city}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        cancelled
                          ? 'bg-red-50 text-red-700'
                          : 'bg-forest-50 text-forest-700'
                      }`}
                    >
                      {cancelled ? 'Cancelled' : 'Confirmed'}
                    </span>
                  </div>

                  <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                    <div>
                      <dt className="flex items-center gap-1 text-xs text-forest-500">
                        <CalendarDays size={13} /> Check-in
                      </dt>
                      <dd className="font-medium text-forest-900">{formatDate(b.checkIn)}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-xs text-forest-500">
                        <CalendarDays size={13} /> Check-out
                      </dt>
                      <dd className="font-medium text-forest-900">{formatDate(b.checkOut)}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-xs text-forest-500">
                        <Moon size={13} /> Nights
                      </dt>
                      <dd className="font-medium text-forest-900">{b.nights}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-xs text-forest-500">
                        <Users size={13} /> Guests
                      </dt>
                      <dd className="font-medium text-forest-900">{b.guests}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-forest-100 pt-4">
                    <p className="text-forest-950">
                      <span className="text-lg font-bold">{formatINR(b.totalPrice)}</span>
                      <span className="text-xs text-forest-500"> · demo booking {b.id}</span>
                    </p>
                    {!cancelled && confirmCancelId !== b.id && (
                      <button
                        onClick={() => setConfirmCancelId(b.id)}
                        className="btn-secondary !border-red-200 !px-4 !py-2 !text-xs !text-red-700 hover:!bg-red-50"
                      >
                        <XCircle size={14} /> Cancel booking
                      </button>
                    )}
                  </div>

                  {/* Two-step cancel confirmation avoids accidental cancellations. */}
                  {confirmCancelId === b.id && (
                    <div className="mt-3 rounded-xl bg-red-50 p-4 text-sm">
                      <p className="font-medium text-red-800">
                        Cancel this demonstration booking? This cannot be undone.
                      </p>
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => {
                            cancelBooking(b.id);
                            setConfirmCancelId(null);
                          }}
                          className="rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          Yes, cancel it
                        </button>
                        <button
                          onClick={() => setConfirmCancelId(null)}
                          className="rounded-full border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          Keep booking
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
