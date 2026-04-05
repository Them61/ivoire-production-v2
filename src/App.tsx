import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WaitlistPopup from './components/WaitlistPopup';
import HomePage from './pages/HomePage';
import EventsList from './pages/EventsList';
import EventPage from './pages/EventPage';
import VIPPage from './pages/VIPPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import PartnersPage from './pages/PartnersPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import WaitlistPage from './pages/WaitlistPage';
import WaitlistConfirmationPage from './pages/WaitlistConfirmationPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import InfiniteScrollingBackground from './components/ui/InfiniteScrollingBackground';

function AppContent() {
  const location = useLocation();
  const isWaitlistPage = location.pathname === '/waitlist' || location.pathname === '/waitlist-confirmation';

  return (
    <div className="min-h-screen flex flex-col">
      {!isWaitlistPage && <Navbar />}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/events/:id" element={<EventPage />} />
          <Route path="/vip" element={<VIPPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/waitlist" element={<WaitlistPage />} />
          <Route path="/waitlist-confirmation" element={<WaitlistConfirmationPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </div>
      {!isWaitlistPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <InfiniteScrollingBackground />
      <ScrollToTop />
      <WaitlistPopup />
      <AppContent />
    </Router>
  );
}
