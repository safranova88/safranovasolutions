import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CoursesPage } from './pages/CoursesPage';
import { ProjectsProductsPage } from './pages/ProjectsProductsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { RouteSEO } from './components/RouteSEO';

const ScrollToLocation: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      let attempts = 0;
      const maxAttempts = 35; // 35 * 40ms = 1400ms, handles AnimatePresence exit delay (~350ms)

      const scrollToTarget = () => {
        const element = document.getElementById(targetId) || document.querySelector(hash);
        if (element) {
          const rect = element.getBoundingClientRect();
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          const headerOffset = 95; // Account for sticky navbar height
          const targetY = rect.top + scrollTop - headerOffset;

          window.scrollTo({
            top: targetY > 0 ? targetY : 0,
            behavior: 'smooth',
          });
          return true;
        }
        return false;
      };

      // Try immediate scroll
      if (scrollToTarget()) return;

      // Poll until element mounts in DOM after route transition
      const interval = setInterval(() => {
        attempts++;
        if (scrollToTarget() || attempts >= maxAttempts) {
          clearInterval(interval);
        }
      }, 40);

      return () => clearInterval(interval);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
};

const AnimatedAppContent: React.FC = () => {
  const location = useLocation();

  return (
    <>
      <RouteSEO />
      <ScrollToLocation />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          {/* Single Services Page */}
          <Route path="/services" element={<ServicesPage />} />
          {/* Single Courses Page */}
          <Route path="/courses" element={<CoursesPage />} />
          {/* Combined Projects & Products Page */}
          <Route path="/projects-products" element={<ProjectsProductsPage />} />
          {/* Single Contact Us Page */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          {/* Legal Pages */}
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
          {/* Fallback to HomePage */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AnimatePresence>
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AnimatedAppContent />
      <FloatingWhatsApp />
    </BrowserRouter>
  );
};

export default App;
