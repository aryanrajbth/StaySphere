import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { EmptyState } from './components/UI';
import { AppProvider } from './context/AppContext';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import WishlistPage from './pages/WishlistPage';
import BookingsPage from './pages/BookingsPage';

/** Scrolls back to the top whenever the route changes. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** 404 page for unknown routes. */
function NotFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The page you are looking for doesn't exist. Let's get you back to exploring stays."
        action={
          <Link to="/" className="btn-primary mt-2">
            Go home
          </Link>
        }
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/property/:id" element={<PropertyDetailPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/bookings" element={<BookingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
