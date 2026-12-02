import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

/**
 * Site footer: about, quick links, contact details and the
 * educational-project disclaimer required for this portfolio build.
 */
export default function Footer() {
  return (
    <footer className="bg-forest-950 text-cream-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand + about */}
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-cream-300/80">
            StaySphere helps you discover handpicked stays across India — heritage havelis,
            beach villas, mountain chalets and lakeside palaces — all in one calm, beautiful
            place.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display text-lg text-cream-100">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/explore', label: 'Explore Stays' },
              { to: '/wishlist', label: 'Wishlist' },
              { to: '/bookings', label: 'My Bookings' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-terracotta-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Destinations */}
        <div>
          <h3 className="font-display text-lg text-cream-100">Destinations</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {['Jaipur', 'Goa', 'Manali', 'Shimla', 'Udaipur', 'Rishikesh'].map((city) => (
              <li key={city}>
                <Link
                  to={`/explore?destination=${encodeURIComponent(city)}`}
                  className="transition-colors hover:text-terracotta-300"
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display text-lg text-cream-100">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-terracotta-300" />
              <span>14 Aravalli Lane, Jaipur 302001, India</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-terracotta-300" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-terracotta-300" />
              <span>hello@staysphere.example</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclaimer bar */}
      <div className="border-t border-forest-800">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs leading-relaxed text-cream-300/70 sm:px-6 lg:px-8">
          <p>
            StaySphere is an educational portfolio project built for demonstration purposes.
            All properties, prices, ratings and reviews are fictional sample data, and all
            bookings are saved locally as demonstrations — no real payments are processed.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} StaySphere. Find Your Perfect Stay.</p>
        </div>
      </div>
    </footer>
  );
}
