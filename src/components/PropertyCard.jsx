import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Heart, Users, BedDouble, Bath, ImageIcon } from 'lucide-react';
import { formatINR } from '../utils/helpers';

/**
 * Small image with a graceful fallback: if the network photo fails to load,
 * a branded green placeholder with the property name is shown instead.
 * Used by every image on the site so the UI never looks broken.
 */
export function SafeImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-forest-100 text-forest-500 ${className}`}
      >
        <ImageIcon size={32} />
        <span className="px-4 text-center text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

/** Small pill listing how many guests a property sleeps. */
function AmenityChips({ amenities, max = 3 }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {amenities.slice(0, max).map((a) => (
        <span
          key={a}
          className="rounded-full bg-cream-100 px-2.5 py-1 text-[11px] font-medium text-forest-700"
        >
          {a}
        </span>
      ))}
      {amenities.length > max && (
        <span className="rounded-full bg-cream-100 px-2.5 py-1 text-[11px] font-medium text-forest-500">
          +{amenities.length - max} more
        </span>
      )}
    </div>
  );
}

/**
 * Property card used on the homepage, explore page and wishlist.
 * `onToggleWishlist` is optional so the card can be reused without one.
 */
export default function PropertyCard({ property, isWishlisted, onToggleWishlist }) {
  const wishlisted = Boolean(isWishlisted);

  return (
    <article className="card group overflow-hidden animate-fade-up">
      <div className="relative">
        <Link to={`/property/${property.id}`} aria-label={`View ${property.title}`}>
          <SafeImage
            src={property.gallery[0]}
            alt={property.title}
            className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {property.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-terracotta-500 px-3 py-1 text-[11px] font-semibold text-white shadow">
            {property.tag}
          </span>
        )}

        {/* Wishlist heart — only interactive when a handler is provided. */}
        {onToggleWishlist && (
          <button
            onClick={() => onToggleWishlist(property.id)}
            aria-label={wishlisted ? `Remove ${property.title} from wishlist` : `Save ${property.title} to wishlist`}
            aria-pressed={wishlisted}
            className={`absolute right-3 top-3 rounded-full p-2 shadow transition-all active:scale-90 ${
              wishlisted
                ? 'bg-terracotta-500 text-white'
                : 'bg-white/90 text-forest-800 hover:bg-white'
            }`}
          >
            <Heart size={17} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/property/${property.id}`}>
              <h3 className="truncate font-display text-lg font-semibold text-forest-950 transition-colors hover:text-forest-600">
                {property.title}
              </h3>
            </Link>
            <p className="mt-1 flex items-center gap-1 text-sm text-forest-600">
              <MapPin size={14} className="shrink-0" />
              {property.area}, {property.city}
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-forest-50 px-2 py-1 text-sm font-semibold text-forest-800">
            <Star size={14} className="fill-terracotta-500 text-terracotta-500" />
            {property.rating}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-4 text-xs text-forest-600">
          <span className="flex items-center gap-1">
            <Users size={14} /> {property.guests} guests
          </span>
          <span className="flex items-center gap-1">
            <BedDouble size={14} /> {property.bedrooms} bed
          </span>
          <span className="flex items-center gap-1">
            <Bath size={14} /> {property.bathrooms} bath
          </span>
        </div>

        <div className="mt-3">
          <AmenityChips amenities={property.amenities} />
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-forest-100 pt-4">
          <p className="text-forest-950">
            <span className="text-xl font-bold">{formatINR(property.price)}</span>
            <span className="text-sm text-forest-600"> / night</span>
          </p>
          <Link
            to={`/property/${property.id}`}
            className="rounded-full bg-forest-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
