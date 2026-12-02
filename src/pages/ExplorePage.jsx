import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, SearchX } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import SearchBar from '../components/SearchBar';
import { EmptyState, LoadingSpinner } from '../components/UI';
import { PROPERTIES } from '../data/properties';
import { useApp } from '../context/AppContext';

/** Simulates loading so the spinner state is visible. */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const ALL_TYPES = [...new Set(PROPERTIES.map((p) => p.type))].sort();
const ALL_AMENITIES = [...new Set(PROPERTIES.flatMap((p) => p.amenities))].sort();
const SORTS = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'rating-desc', label: 'Highest rated' },
];

const PRICE_STEPS = [3000, 5000, 7500, 12000];

export default function ExplorePage() {
  const { search, setSearch, isWishlisted, toggleWishlist } = useApp();
  const [urlParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [destination, setDestination] = useState(search.destination);
  const [checkIn, setCheckIn] = useState(search.checkIn);
  const [checkOut, setCheckOut] = useState(search.checkOut);
  const [guests, setGuests] = useState(search.guests);
  const [maxPrice, setMaxPrice] = useState(12000);
  const [types, setTypes] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [sortBy, setSortBy] = useState('recommended');
  const [showFilters, setShowFilters] = useState(false);

  // Support /explore?destination=Goa links from the footer & homepage.
  useEffect(() => {
    const dest = urlParams.get('destination');
    if (dest && dest !== 'all') setDestination(dest);
  }, [urlParams]);

  // Brief loading state whenever the destination changes.
  useEffect(() => {
    let active = true;
    setLoading(true);
    delay(450).then(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [destination]);

  /** Applies destination search, guest capacity, filters and sorting. */
  const results = useMemo(() => {
    let list = [...PROPERTIES];

    if (destination.trim()) {
      const q = destination.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.city.toLowerCase().includes(q) ||
          p.area.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q)
      );
    }
    list = list.filter((p) => p.guests >= guests);
    list = list.filter((p) => p.price <= maxPrice);
    if (types.length) list = list.filter((p) => types.includes(p.type));
    if (amenities.length) {
      list = list.filter((p) => amenities.every((a) => p.amenities.includes(a)));
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break; // recommended = original order
    }
    return list;
  }, [destination, guests, maxPrice, types, amenities, sortBy]);

  const persistSearch = () => setSearch({ destination, checkIn, checkOut, guests });

  const toggleInList = (list, setList, value) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const clearFilters = () => {
    setDestination('');
    setMaxPrice(12000);
    setTypes([]);
    setAmenities([]);
    setSortBy('recommended');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">
        Explore stays
      </h1>
      <p className="mt-2 text-forest-600">
        {results.length} {results.length === 1 ? 'stay' : 'stays'}
        {destination ? ` in "${destination}"` : ' across India'} matching your search
      </p>

      {/* Search + sort bar */}
      <div className="mt-6 space-y-4">
        <SearchBar
          destination={destination}
          onDestinationChange={setDestination}
          checkIn={checkIn}
          onCheckInChange={setCheckIn}
          checkOut={checkOut}
          onCheckOutChange={setCheckOut}
          guests={guests}
          onGuestsChange={setGuests}
          navigateOnSubmit={false}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            className="btn-secondary !py-2 md:hidden"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
          >
            <SlidersHorizontal size={15} /> Filters
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm font-medium text-forest-700">
              Sort by
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="field !w-auto !py-2"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* ------------------------------------ Filter sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          <div className="card sticky top-24 space-y-6 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Filters</h2>
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-terracotta-600 hover:underline"
              >
                Clear all
              </button>
            </div>

            {/* Price */}
            <div>
              <p className="label">Max price per night</p>
              <input
                type="range"
                min="2500"
                max="12000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-forest-700"
                aria-label="Maximum price per night"
              />
              <p className="text-sm font-medium text-forest-800">Up to ₹{maxPrice.toLocaleString('en-IN')}</p>
            </div>

            {/* Property type */}
            <div>
              <p className="label">Property type</p>
              <div className="space-y-1.5">
                {ALL_TYPES.map((t) => (
                  <label key={t} className="flex cursor-pointer items-center gap-2 text-sm text-forest-800">
                    <input
                      type="checkbox"
                      checked={types.includes(t)}
                      onChange={() => toggleInList(types, setTypes, t)}
                      className="h-4 w-4 rounded accent-forest-700"
                    />
                    {t}
                  </label>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <p className="label">Amenities</p>
              <div className="space-y-1.5">
                {ALL_AMENITIES.map((a) => (
                  <label key={a} className="flex cursor-pointer items-center gap-2 text-sm text-forest-800">
                    <input
                      type="checkbox"
                      checked={amenities.includes(a)}
                      onChange={() => toggleInList(amenities, setAmenities, a)}
                      className="h-4 w-4 rounded accent-forest-700"
                    />
                    {a}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* ------------------------------------ Results grid */}
        <div>
          {loading ? (
            <LoadingSpinner label="Finding stays for you…" />
          ) : results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No stays match your search"
              description="Try a different destination, raise your max price, or remove a few amenity filters."
              action={
                <button onClick={clearFilters} className="btn-primary mt-2">
                  Clear filters
                </button>
              }
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <div key={p.id} style={{ animationDelay: `${i * 50}ms` }}>
                  <PropertyCard
                    property={p}
                    isWishlisted={isWishlisted(p.id)}
                    onToggleWishlist={toggleWishlist}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Persist the search whenever the user is happy with it */}
          {!loading && results.length > 0 && (
            <p className="mt-8 text-center text-sm text-forest-500">
              Tip: your search is remembered — dates and guests carry over to the booking form.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
