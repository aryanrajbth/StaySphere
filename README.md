# StaySphere — Find Your Perfect Stay

StaySphere is a fully responsive vacation rental and property booking web application built for a front-end developer portfolio and technical interviews. It lets users discover handpicked demonstration stays across six Indian destinations, view rich property detail pages, save favourites to a wishlist, and make clearly-labelled demonstration bookings — all persisted locally in the browser.

> **Note:** StaySphere is an educational portfolio project. All properties, prices, ratings and reviews are fictional sample data. Bookings are saved locally as demonstrations only — no real payments, authentication or backend is involved.

## Features

### Homepage
- Premium hero section with slow zoom animation and layered gradient overlay
- Integrated search bar: destination, check-in date, check-out date and guest count
- Popular destinations grid (Jaipur, Goa, Manali, Shimla, Udaipur, Rishikesh)
- Featured properties section with loading skeletons
- Sticky navbar with logo, Explore, Wishlist and My Bookings (collapses to a mobile menu)

### Property Listings (Explore)
- 16 realistic demonstration properties across 6 destinations
- Search by destination, area or property name
- Filter by max price (slider), property type and amenities (checkboxes)
- Sorting: recommended, price low→high, price high→low, highest rated
- Responsive filter sidebar (collapsible drawer-style panel on mobile)
- Friendly empty state with a "clear filters" action when nothing matches

### Property Details
- Interactive image gallery with thumbnail selection
- Full description, amenity list, guest capacity, bedrooms and bathrooms
- Sample guest reviews with ratings
- Booking form with date pickers and guest selector
- Automatic nights + total price calculation in INR
- Booking confirmation banner (clearly labelled as a demonstration)
- "More stays in this city" recommendations

### Wishlist
- Add/remove favourites via the heart button on cards and detail pages
- Persisted in localStorage — survives page reloads
- Empty state guiding users back to Explore

### Booking System
- Validates check-in (not in the past) and check-out (after check-in)
- Nights and total cost calculated automatically in INR
- Booking confirmation with a generated reference id
- Demo bookings saved to localStorage
- My Bookings page: view all bookings and cancel with a two-step confirmation

### Footer
- About StaySphere, quick links, destination links and contact section
- Clear statement that this is an educational portfolio project

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React 18 | UI library (functional components + hooks) |
| Vite | Development server and build tool |
| JavaScript ES6+ | Application logic |
| Tailwind CSS | Utility-first styling and design system |
| React Router | Client-side routing |
| Lucide React | Icon set |
| LocalStorage | Wishlist, demo bookings and last search persistence |
| JSON sample data | Properties, destinations and reviews |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The app runs at the local address shown in your terminal (typically http://localhost:5173).

## Project Architecture

```
src/
├── components/        # Reusable UI components
│   ├── Logo.jsx           # Inline-SVG StaySphere brand mark
│   ├── Navbar.jsx         # Sticky navigation with mobile menu
│   ├── Footer.jsx         # Footer with about, links, contact, disclaimer
│   ├── PropertyCard.jsx   # Property card + SafeImage with fallback
│   ├── SearchBar.jsx      # Destination/date/guest search with validation
│   └── UI.jsx             # LoadingSpinner, EmptyState, SectionHeader
├── context/
│   └── AppContext.jsx     # Shared state: wishlist, bookings, search
├── data/
│   └── properties.js      # Sample properties, destinations, reviews
├── pages/
│   ├── HomePage.jsx           # Hero, search, destinations, featured
│   ├── ExplorePage.jsx        # Listings with filters and sorting
│   ├── PropertyDetailPage.jsx # Gallery, reviews, booking flow
│   ├── WishlistPage.jsx       # Saved properties
│   └── BookingsPage.jsx       # Demo bookings + cancellation
├── utils/
│   ├── helpers.js          # INR formatting, date math, validation
│   └── useLocalStorage.js  # localStorage-backed state hook
├── App.tsx             # Router + layout shell
├── index.css           # Tailwind layers + design system classes
└── main.tsx            # Entry point
```

### Design system
- **Colours:** forest green (primary), cream white (surfaces), warm terracotta (accents) — defined as multi-shade ramps in `tailwind.config.js`
- **Typography:** Playfair Display for headings, Inter for body text
- **Spacing:** 8px grid system with Tailwind spacing utilities
- **Motion:** fade-up entrance animations, hero zoom, hover scale on images and cards

## Key Implementation Notes

- **State sharing:** `AppContext` provides the wishlist, demo bookings and last search to every page; updates flow through small, named actions (`toggleWishlist`, `addBooking`, `cancelBooking`).
- **Persistence:** the `useLocalStorage` hook keeps any state in sync with localStorage, with graceful fallbacks if storage is unavailable.
- **Resilient images:** every photo renders through `SafeImage`, which swaps in a branded placeholder if the network image fails.
- **Validation:** the `validateStay` helper guards against past dates and reversed ranges; the booking form also enforces each property's guest capacity.
- **Loading & empty states:** simulated short delays with spinners/skeletons, plus dedicated empty states for search results, the wishlist and bookings.
