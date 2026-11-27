import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

interface HeaderProps {
  onOpenEnquiry: () => void;
  activePage?: 'home' | 'about' | 'services' | 'courses' | 'projects-products' | 'contact';
}

export const Header: React.FC<HeaderProps> = ({ onOpenEnquiry, activePage = 'home' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = activePage === 'home';
  const isAbout = activePage === 'about';
  const isServices = activePage === 'services';
  const isCourses = activePage === 'courses';
  const isProjectsProducts = activePage === 'projects-products';
  const isContact = activePage === 'contact';
  const prefix = isHome ? '' : '/';

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200 py-3'
          : 'bg-white border-b border-gray-200 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Company Logo & Identity */}
        <a
          href="/"
          className="flex items-center space-x-2.5 group"
        >
          <img
            src="/images/company-logo.jpg"
            alt="Safranova Solutions Logo"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7 text-sm font-medium text-brand-primaryText">
          <a
            href={isHome ? '#home' : '/'}
            className={`${
              isHome
                ? 'text-brand-blue font-semibold hover:text-blue-700'
                : 'text-brand-secondaryText hover:text-brand-primaryText hover:text-brand-blue'
            } transition-colors`}
          >
            Home
          </a>

          <a
            href="/about"
            className={`${
              isAbout
                ? 'text-brand-blue font-semibold hover:text-blue-700'
                : 'text-brand-secondaryText hover:text-brand-primaryText hover:text-brand-blue'
            } transition-colors`}
          >
            About Us
          </a>

          {/* Services Direct Link */}
          <a
            href="/services"
            className={`${
              isServices
                ? 'text-brand-blue font-semibold hover:text-blue-700'
                : 'text-brand-secondaryText hover:text-brand-primaryText hover:text-brand-blue'
            } transition-colors`}
          >
            Services
          </a>

          {/* Courses Direct Link */}
          <a
            href="/courses"
            className={`${
              isCourses
                ? 'text-brand-blue font-semibold hover:text-blue-700'
                : 'text-brand-secondaryText hover:text-brand-primaryText hover:text-brand-blue'
            } transition-colors`}
          >
            Courses
          </a>

          {/* Combined Projects & Products Direct Link */}
          <a
            href="/projects-products"
            className={`${
              isProjectsProducts
                ? 'text-brand-blue font-semibold hover:text-blue-700'
                : 'text-brand-secondaryText hover:text-brand-primaryText hover:text-brand-blue'
            } transition-colors`}
          >
            Projects &amp; Products
          </a>

          {/* Contact Direct Link */}
          <a
            href="/contact"
            className={`${
              isContact
                ? 'text-brand-blue font-semibold hover:text-blue-700'
                : 'text-brand-secondaryText hover:text-brand-primaryText hover:text-brand-blue'
            } transition-colors`}
          >
            Contact
          </a>
        </nav>

        {/* Primary Action Buttons */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          <a
            href="https://wa.me/916385814018?text=Hello%20Safranova%20Solutions,%20I%20would%20like%20to%20enquire%20about%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            title="Chat directly on WhatsApp"
            aria-label="Direct WhatsApp Chat"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            <span>WhatsApp</span>
          </a>
          <button
            onClick={onOpenEnquiry}
            className="bg-brand-blue hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            Enquiry Now
          </button>

          {/* Mobile menu hamburger button */}
          <button
            type="button"
            className="lg:hidden p-1.5 text-brand-primaryText hover:text-brand-blue focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3 shadow-lg overflow-hidden"
          >
            <a
              href={isHome ? '#home' : '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-semibold py-1 ${
                isHome ? 'text-brand-blue' : 'text-brand-secondaryText hover:text-brand-primaryText'
              }`}
            >
              Home
            </a>
            <a
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-semibold py-1 ${
                isAbout ? 'text-brand-blue' : 'text-brand-secondaryText hover:text-brand-primaryText'
              }`}
            >
              About Us
            </a>
            <a
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-semibold py-1 ${
                isServices ? 'text-brand-blue' : 'text-brand-secondaryText hover:text-brand-primaryText'
              }`}
            >
              Services
            </a>
            <a
              href="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-semibold py-1 ${
                isCourses ? 'text-brand-blue' : 'text-brand-secondaryText hover:text-brand-primaryText'
              }`}
            >
              Courses
            </a>
            <a
              href="/projects-products"
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-semibold py-1 ${
                isProjectsProducts ? 'text-brand-blue' : 'text-brand-secondaryText hover:text-brand-primaryText'
              }`}
            >
              Projects &amp; Products
            </a>
            <a
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-semibold py-1 ${
                isContact ? 'text-brand-blue' : 'text-brand-secondaryText hover:text-brand-primaryText'
              }`}
            >
              Contact
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <a
                href="https://wa.me/916385814018?text=Hello%20Safranova%20Solutions,%20I%20would%20like%20to%20enquire%20about%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>WhatsApp Chat</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full text-center bg-brand-blue hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
              >
                Enquiry Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
