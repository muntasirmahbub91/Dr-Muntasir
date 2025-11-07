
import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { QuizProvider } from './contexts/QuizContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EntServicesPage from './pages/EntServicesPage';
import ThyroidPage from './pages/ThyroidPage';
import ThyroidBookletPage from './pages/ThyroidBookletPage';
import ThyroidCalculatorPage from './pages/ThyroidCalculatorPage';
import RhinoplastyPage from './pages/RhinoplastyPage';
import EarSurgeryPage from './pages/EarSurgeryPage';
import BookingPage from './pages/BookingPage';
import StorePage from './pages/StorePage';
import CheckoutPage from './pages/CheckoutPage';
import FaqPage from './pages/FaqPage';
import FaqEntPage from './pages/FaqEntPage';
import ThyroidTestPage from './pages/ThyroidTestPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <QuizProvider>
        <HashRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/ent-services" element={<EntServicesPage />} />
              <Route path="/thyroid" element={<ThyroidPage />} />
              <Route path="/thyroid/booklet" element={<ThyroidBookletPage />} />
              <Route path="/thyroid/calculator" element={<ThyroidCalculatorPage />} />
              <Route path="/thyroid/home-test" element={<ThyroidTestPage />} />
              <Route path="/rhinoplasty" element={<RhinoplastyPage />} />
              <Route path="/ear-surgery" element={<EarSurgeryPage />} />
              <Route path="/booking" element={<BookingPage />} />
              <Route path="/store" element={<StorePage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/faq/ent" element={<FaqEntPage />} />
              <Route path="/contact" element={<Navigate to="/booking" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </QuizProvider>
    </LanguageProvider>
  );
};

export default App;