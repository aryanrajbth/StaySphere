# Project memory

## Product intent & audience

- **StaySphere** — vacation rental / property booking web app.
- Tagline: "Find Your Perfect Stay."
- Front-end portfolio / interview project; clearly labelled as an educational demo throughout (footer disclaimer, booking confirmations marked "demonstration only").
- No backend, authentication, real payments, or paid APIs in this version.
- Indian market focus: 16 sample properties across Jaipur, Goa, Manali, Shimla, Udaipur, Rishikesh; prices in INR.

## Brand personality & voice

- Premium, hospitality-inspired, professional.
- Warm and trustworthy rather than playful.
- Original branding with a custom StaySphere logo drawn as inline SVG.

## Visual design & UX direction

- Palette: forest green primary, cream white background, terracotta / warm accent.
- Typography: Playfair Display (display) + Inter (body).
- Animations: fade-up entrances, slow-zoom hero image, hover lifts on cards.
- Layout: elegant spacing, sticky booking card on details page, collapsible filter panel on mobile.
- Components: property cards with image, location, nightly price, amenities, rating; reusable booking form; skeleton loaders; friendly empty states with CTAs; branded green image fallback on `<img>` error.
- Fully responsive: desktop / tablet / mobile, with a mobile nav menu.
- Iconography from lucide-react per global setup.

## Decisions, constraints & rationale

- State persistence via LocalStorage for wishlist and demo bookings (no server).
- App-level shared state for wishlist, bookings, and search context.
- React Router for multi-page navigation; 404 page included.
- Image sourcing: stock photo service was unavailable during build, so curated stable Unsplash CDN URLs are used; every image has a graceful styled fallback so the UI never appears broken.
- Booking cancellation uses a two-step confirmation to prevent accidental deletes.
- Booking flow validates check-in/check-out dates, computes nights, and auto-calculates INR total with a confirmation reference number.
- Folder structure kept clean with reusable components and beginner-friendly comments.
- README.md generated with setup, stack, features, and architecture overview.

## Open questions & assumptions

- Image source stability: Unsplash CDN URLs are assumed reliable long-term; fallback handles failures but a dedicated image asset strategy may be revisited.
- Scope limited to 6 destinations / 16 properties; expanding data set not yet requested.
- INR-only pricing assumed sufficient for the target audience.
- No authentication means wishlist/bookings are device-local only.