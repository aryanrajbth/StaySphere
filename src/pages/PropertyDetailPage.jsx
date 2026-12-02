import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Star,
  Users,
  BedDouble,
  Bath,
  Heart,
  ChevronLeft,
  Check,
  Wifi,
  CalendarDays,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SafeImage } from '../components/PropertyCard';
import { LoadingSpinner, EmptyState } from '../components/UI';
import { PROPERTIES, getPropertyById } from '../data/properties';
import { useApp } from '../context/AppContext';
import { formatINR, formatDate, todayISO, validateStay, countNights } from '../utils/helpers';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const AMENITY_ICONS = { Wifi, 'Swimming Pool': Check, 'Free Parking': Check };

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { search, setSearch, isWishlisted, toggleWishlist, addBooking } = useApp();

  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [checkIn, setCheckIn] = useState(search.checkIn);
  const [checkOut, setCheckOut] = useState(search.checkOut);
  const [guests, setGuests] = useState(search.guests);
  const [formError, setFormError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const property = getPropertyById(id);

  // Simulated load whenever the property id changes.
  useEffect(() => {
    let active = true;
    setLoading(true);
    setConfirmation(null);
    window.scrollTo({ top: 0 });
    delay(450).then(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const nights = countNights(checkIn, checkOut);
  const totalPrice = nights * (property?.price || 0);
  const wishlisted = property ? isWishlisted(property.id) : false;

  const similar = useMemo(
    () =>
      property
        ? PROPERTIES.filter((p) => p.city === property.city && p.id !== property.id).slice(0, 3)
        : [],
    [property]
  );

  if (!property) {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <EmptyState
          icon={AlertCircle}
          title="Property not found"
          description="The stay you are looking for does not exist or may have been removed."
          action={
            <Link to="/explore" className="btn-primary mt-2">
              Browse all stays
            </Link>
          }
        />
      </div>
    );
  }

  /** Books the stay after validating the dates. */
  const handleBook = (e) => {
    e.preventDefault();
    const { error } = validateStay(checkIn, checkOut);
    if (error) {
      setFormError(error);
      return;
    }
    if (guests > property.guests) {
      setFormError(`This stay hosts up to ${property.guests} guests. Please reduce the guest count.`);
      return;
    }
    setFormError(null);

    const booking = addBooking({ propertyId: property.id, checkIn, checkOut, guests });
    if (booking) {
      setConfirmation(booking);
      // Remember the chosen dates for future searches.
      setSearch({ ...search, destination: property.city, checkIn, checkOut, guests });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  /* -------------------------------------------------- Loading state */
  if (loading) return <LoadingSpinner label="Opening this stay…" />;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      {/* Breadcrumb / back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:underline"
      >
        <ChevronLeft size={16} /> Back
      </button>

      {/* --------------------------------------------- Booking confirmation */}
      {confirmation && (
        <div
          role="status"
          className="mb-8 rounded-2xl border border-forest-300 bg-forest-50 p-6 animate-fade-up"
        >
          <div className="flex items-start gap-4">
            <CheckCircle2 size={28} className="shrink-0 text-forest-600" />
            <div className="flex-1">
              <h2 className="font-display text-xl font-semibold text-forest-950">
                Booking confirmed — demonstration only
              </h2>
              <p className="mt-1 text-sm text-forest-700">
                Confirmation <span className="font-semibold">{confirmation.id}</span> · saved locally to
                this browser as a demo booking. No payment has been taken.
              </p>
              <p className="mt-2 text-sm text-forest-800">
                {property.title} · {formatDate(confirmation.checkIn)} → {formatDate(confirmation.checkOut)} ·{' '}
                {confirmation.nights} night{confirmation.nights > 1 ? 's' : ''} ·{' '}
                {confirmation.guests} guests · <strong>{formatINR(confirmation.totalPrice)}</strong>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/bookings" className="btn-primary !py-2 !text-xs">
                  View my bookings
                </Link>
                <button className="btn-secondary !py-2 !text-xs" onClick={() => setConfirmation(null)}>
                  Keep browsing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------- Header + gallery */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">
            {property.title}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-forest-600">
            <span className="flex items-center gap-1">
              <MapPin size={15} /> {property.area}, {property.city}
            </span>
            <span className="flex items-center gap-1">
              <Star size={15} className="fill-terracotta-500 text-terracotta-500" />
              {property.rating} ({property.reviews} reviews)
            </span>
          </p>
        </div>
        <button
          onClick={() => toggleWishlist(property.id)}
          aria-pressed={wishlisted}
          className={`btn-secondary ${wishlisted ? '!bg-terracotta-500 !text-white !border-terracotta-500' : ''}`}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
          {wishlisted ? 'Saved' : 'Save to wishlist'}
        </button>
      </div>

      {/* Gallery */}
      <div className="mt-6 grid gap-3 lg:grid-cols-[2fr_1fr]">
        <SafeImage
          src={property.gallery[activeImage]}
          alt={`${property.title} photo ${activeImage + 1}`}
          className="h-72 w-full rounded-2xl object-cover sm:h-96"
        />
        <div className="grid grid-cols-4 gap-3 lg:grid-cols-2">
          {property.gallery.slice(0, 4).map((src, i) => (
            <button
              key={src}
              onClick={() => setActiveImage(i)}
              aria-label={`Show photo ${i + 1}`}
              className={`overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 ${
                activeImage === i ? 'ring-2 ring-forest-700' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <SafeImage src={src} alt="" className="h-20 w-full object-cover sm:h-[186px]" />
            </button>
          ))}
        </div>
      </div>

      {/* --------------------------------------------- Details + booking */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
        <div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-y border-forest-100 py-4 text-sm font-medium text-forest-800">
            <span className="flex items-center gap-2">
              <Users size={16} /> Up to {property.guests} guests
            </span>
            <span className="flex items-center gap-2">
              <BedDouble size={16} /> {property.bedrooms} bedroom{property.bedrooms > 1 ? 's' : ''}
            </span>
            <span className="flex items-center gap-2">
              <Bath size={16} /> {property.bathrooms} bathroom{property.bathrooms > 1 ? 's' : ''}
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} /> {property.type}
            </span>
          </div>

          <h2 className="mt-8 font-display text-2xl font-semibold">About this stay</h2>
          <p className="mt-3 leading-relaxed text-forest-800">{property.description}</p>

          <h2 className="mt-10 font-display text-2xl font-semibold">What this place offers</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {property.amenities.map((a) => {
              const Icon = AMENITY_ICONS[a] || Check;
              return (
                <li key={a} className="flex items-center gap-3 text-sm text-forest-800">
                  <span className="rounded-full bg-forest-50 p-1.5 text-forest-600">
                    <Icon size={15} />
                  </span>
                  {a}
                </li>
              );
            })}
          </ul>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Reviews <span className="text-base font-normal text-forest-500">({property.reviews} total, sample)</span>
          </h2>
          <div className="mt-4 space-y-4">
            {property.reviews_list.map((r) => (
              <article key={r.id} className="card p-5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-forest-950">{r.guestName}</p>
                  <span className="flex items-center gap-1 text-sm font-semibold text-forest-800">
                    <Star size={14} className="fill-terracotta-500 text-terracotta-500" /> {r.rating}
                  </span>
                </div>
                <p className="text-xs text-forest-500">{r.date}</p>
                <p className="mt-2 text-sm leading-relaxed text-forest-800">{r.comment}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Booking card */}
        <aside>
          <form onSubmit={handleBook} className="card sticky top-24 p-6">
            <p className="text-forest-950">
              <span className="text-2xl font-bold">{formatINR(property.price)}</span>
              <span className="text-sm text-forest-600"> / night</span>
            </p>

            {formError && (
              <p
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                {formError}
              </p>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="bk-in">
                  Check-in
                </label>
                <input
                  id="bk-in"
                  type="date"
                  className="field !px-3"
                  min={todayISO()}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
              <div>
                <label className="label" htmlFor="bk-out">
                  Check-out
                </label>
                <input
                  id="bk-out"
                  type="date"
                  className="field !px-3"
                  min={checkIn || todayISO()}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="label" htmlFor="bk-guests">
                Guests (max {property.guests})
              </label>
              <select
                id="bk-guests"
                className="field"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              >
                {[...Array(property.guests)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} guest{i > 0 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Automatic total calculation */}
            <div className="mt-5 space-y-2 border-t border-forest-100 pt-4 text-sm">
              <div className="flex justify-between text-forest-700">
                <span>
                  {formatINR(property.price)} × {nights || 0} night{nights === 1 ? '' : 's'}
                </span>
                <span>{formatINR(totalPrice)}</span>
              </div>
              <div className="flex justify-between font-bold text-forest-950">
                <span>Total</span>
                <span>{formatINR(totalPrice)}</span>
              </div>
              {nights === 0 && (
                <p className="flex items-center gap-1.5 text-xs text-forest-500">
                  <CalendarDays size={13} /> Pick your dates to see the total.
                </p>
              )}
            </div>

            <button type="submit" className="btn-primary mt-5 w-full">
              Book this stay
            </button>
            <p className="mt-3 text-center text-xs text-forest-500">
              Demonstration booking — saved locally, no payment involved.
            </p>
          </form>
        </aside>
      </div>

      {/* --------------------------------------------- Similar stays */}
      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-forest-950">
            More stays in {property.city}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <Link
                key={p.id}
                to={`/property/${p.id}`}
                className="card group overflow-hidden"
              >
                <SafeImage
                  src={p.gallery[0]}
                  alt={p.title}
                  className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-forest-950">{p.title}</h3>
                    <p className="text-sm text-forest-600">{formatINR(p.price)} / night</p>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-semibold text-forest-800">
                    <Star size={14} className="fill-terracotta-500 text-terracotta-500" />
                    {p.rating}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
