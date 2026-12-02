import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { EmptyState } from '../components/UI';
import { getPropertyById } from '../data/properties';
import { useApp } from '../context/AppContext';

/** Wishlist page: shows saved properties, persisted in localStorage. */
export default function WishlistPage() {
  const { wishlist, toggleWishlist, isWishlisted } = useApp();

  const saved = wishlist.map(getPropertyById).filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">Wishlist</h1>
      <p className="mt-2 text-forest-600">
        {saved.length === 0
          ? 'Stays you save will appear here.'
          : `${saved.length} saved ${saved.length === 1 ? 'stay' : 'stays'} — saved in this browser.`}
      </p>

      <div className="mt-10">
        {saved.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Your wishlist is empty"
            description="Tap the heart on any property to save it here for later. Your wishlist is stored locally, so it will still be here next time you visit."
            action={
              <Link to="/explore" className="btn-primary mt-2">
                Explore stays
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {saved.map((p, i) => (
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
      </div>
    </div>
  );
}
