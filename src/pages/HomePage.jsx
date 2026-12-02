import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Tag } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { SafeImage } from '../components/PropertyCard';
import { SectionHeader } from '../components/UI';
import { DESTINATIONS, PROPERTIES } from '../data/properties';
import { useApp } from '../context/AppContext';

/** Simulates a short network delay so loading states are visible. */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const HERO_IMAGE = PROPERTIES[3].gallery[1];

export default function HomePage() {
  const { search, setSearch, isWishlisted, toggleWishlist } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Brief loading state so the skeleton/spinner pattern is demonstrated.
  useEffect(() => {
    let active = true;
    delay(600).then(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  // Featured = the highest-rated stays.
  const featured = useMemo(
    () => [...PROPERTIES].sort((a, b) => b.rating - a.rating).slice(0, 4),
    []
  );

  const heroSearch = (dest, checkIn, checkOut, guests) => {
    setSearch({ destination: dest, checkIn, checkOut, guests });
  };

  return (
    <div>
      {/* ------------------------------------------------ Hero + search */}
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={HERO_IMAGE}
            alt=""
            className="h-full w-full animate-hero-zoom object-cover"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/45 to-forest-950/75" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 pt-32 text-center sm:px-6">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.3em] text-terracotta-300">
            StaySphere
          </p>
          <h1 className="animate-fade-up mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Find Your Perfect Stay
          </h1>
          <p className="animate-fade-up mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-200 sm:text-lg">
            Handpicked heritage havelis, beach villas and mountain chalets across India —
            chosen for character, comfort and views worth waking up for.
          </p>

          <div className="animate-fade-up mt-10 text-left">
            <SearchBar
              destination={search.destination}
              onDestinationChange={(v) => heroSearch(v, search.checkIn, search.checkOut, search.guests)}
              checkIn={search.checkIn}
              onCheckInChange={(v) => heroSearch(search.destination, v, search.checkOut, search.guests)}
              checkOut={search.checkOut}
              onCheckOutChange={(v) => heroSearch(search.destination, search.checkIn, v, search.guests)}
              guests={search.guests}
              onGuestsChange={(v) => heroSearch(search.destination, search.checkIn, search.checkOut, v)}
            />
          </div>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-cream-200">
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-terracotta-300" /> Trusted demo listings
            </span>
            <span className="flex items-center gap-2">
              <Sparkles size={16} className="text-terracotta-300" /> Handpicked properties
            </span>
            <span className="flex items-center gap-2">
              <Tag size={16} className="text-terracotta-300" /> Transparent INR pricing
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Popular destinations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Popular Destinations"
          title="Where will you go next?"
          linkTo="/explore"
          linkLabel="Browse all stays"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <button
              key={d.id}
              onClick={() => navigate(`/explore?destination=${encodeURIComponent(d.name)}`)}
              style={{ animationDelay: `${i * 60}ms` }}
              className="group relative h-56 animate-fade-up overflow-hidden rounded-2xl text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
            >
              <SafeImage
                src={d.image}
                alt={`${d.name} stays`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="font-display text-2xl font-semibold text-white">{d.name}</h3>
                <p className="text-sm text-cream-200">{d.tagline}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-terracotta-300">
                  {d.propertyCount} stays
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Featured properties */}
      <section className="bg-cream-100/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Stays"
            title="Guest favourites this season"
            linkTo="/explore"
            linkLabel="See all 16 stays"
          />
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="card h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <div key={p.id} style={{ animationDelay: `${i * 70}ms` }}>
                  <PropertyCard
                    property={p}
                    isWishlisted={isWishlisted(p.id)}
                    onToggleWishlist={toggleWishlist}
                  />
                </div>
              ))}
            </div>
          )}
          <div className="mt-10 text-center">
            <Link to="/explore" className="btn-primary">
              Explore all stays <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
