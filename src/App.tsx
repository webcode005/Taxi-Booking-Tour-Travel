import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AirportTransfersPage } from './pages/AirportTransfersPage';
import { MaheToursPage } from './pages/MaheToursPage';
import { CruiseExcursionsPage } from './pages/CruiseExcursionsPage';
import { TurkishToursPage } from './pages/TurkishToursPage';
import { LuggageTransferPage } from './pages/LuggageTransferPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/airport-transfers" element={<AirportTransfersPage />} />
              <Route path="/mahe-island-tours" element={<MaheToursPage />} />
              <Route path="/cruise-excursions" element={<CruiseExcursionsPage />} />
              <Route path="/turkish-tours" element={<TurkishToursPage />} />
              <Route path="/luggage-transfer" element={<LuggageTransferPage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
