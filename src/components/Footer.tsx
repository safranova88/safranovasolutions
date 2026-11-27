import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-navy text-slate-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* 4 Columns (Section 15) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <a href="/" className="inline-block">
              <div className="bg-white rounded-lg px-3 py-2 inline-block">
                <img
                  src="/images/company-logo.jpg"
                  alt="Safranova Solutions Logo"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Professional engineering consultation, BIM coordination, precision CAD drafting, technical academy programs, and IT software solutions based in Tirunelveli, Tamil Nadu, India.
            </p>
            <div className="text-[11px] text-brand-cyan font-mono">
              BIM &amp; CAD Solutions · ISO Compliant Workflows
            </div>
            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href="https://www.instagram.com/media__skyline__mep/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20 hover:bg-pink-500/20 hover:text-pink-300 text-xs font-medium transition-all"
                title="Follow Instagram: @media__skyline__mep"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590389671473"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-600/20 hover:bg-blue-600/20 hover:text-blue-300 text-xs font-medium transition-all"
                title="Follow Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="/#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Engineering Services
                </a>
              </li>
              <li>
                <a href="/#courses" className="hover:text-white transition-colors">
                  Courses &amp; Academy
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-white transition-colors">
                  Projects Portfolio
                </a>
              </li>
              <li>
                <a href="/#products" className="hover:text-white transition-colors">
                  Products &amp; Design
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Courses */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Services &amp; Courses
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="/#mep" className="hover:text-white transition-colors">
                  MEP Engineering Design
                </a>
              </li>
              <li>
                <a href="/#bim" className="hover:text-white transition-colors">
                  BIM Modeling &amp; Clash Resolution
                </a>
              </li>
              <li>
                <a href="/#cad" className="hover:text-white transition-colors">
                  CAD Drafting &amp; Shop Drawings
                </a>
              </li>
              <li>
                <a href="/#it" className="hover:text-white transition-colors">
                  IT &amp; Digital Solutions
                </a>
              </li>
              <li>
                <a href="/#mep-courses" className="hover:text-white transition-colors">
                  MEP Engineering Courses
                </a>
              </li>
              <li>
                <a href="/#it-courses" className="hover:text-white transition-colors">
                  IT &amp; Full-Stack Courses
                </a>
              </li>
              <li>
                <a href="/#product-courses" className="hover:text-white transition-colors">
                  Product Design &amp; CAD Courses
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Contact Information
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <span className="material-symbols-outlined text-base text-brand-cyan flex-shrink-0 mt-0.5">
                  location_on
                </span>
                <a href="https://maps.app.goo.gl/TNMHHoZjGkNKaZVy9" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Firthouse Complex, 35, B/2, Ambai Rd, Hameempuram, Melapalayam, Tirunelveli, Tamil Nadu 627005
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="material-symbols-outlined text-base text-brand-cyan flex-shrink-0 mt-0.5">
                  call
                </span>
                <div className="flex flex-col space-y-0.5">
                  <a href="tel:+916385814018" className="hover:text-white transition-colors">
                    +91 63858 14018
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2.5">
                <span className="material-symbols-outlined text-base text-brand-cyan flex-shrink-0">
                  mail
                </span>
                <a
                  href="mailto:admin@safranovasolutions.com"
                  onClick={() => {
                    navigator.clipboard?.writeText('admin@safranovasolutions.com');
                  }}
                  className="hover:text-white transition-colors"
                  title="Click to email (copies admin@safranovasolutions.com to clipboard)"
                >
                  admin@safranovasolutions.com
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="material-symbols-outlined text-base text-brand-cyan flex-shrink-0 mt-0.5">
                  chat
                </span>
                <div className="flex flex-col space-y-0.5">
                  <a href="https://wa.me/916385814018?text=Hello%20Safranova%20Solutions,%20I%20would%20like%20to%20enquire%20about%20your%20services" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp: +91 63858 14018
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2.5">
                <span className="flex-shrink-0 text-pink-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </span>
                <a
                  href="https://www.instagram.com/media__skyline__mep/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-300 transition-colors"
                  title="Instagram: @media__skyline__mep"
                >
                  Instagram: @media__skyline__mep
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <span className="flex-shrink-0 text-blue-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </span>
                <a
                  href="https://www.facebook.com/profile.php?id=61590389671473"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-300 transition-colors"
                  title="Facebook"
                >
                  Facebook: Safranova Solutions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Notice */}
        <div className="pt-8 mt-10 border-t border-gray-800 text-center sm:flex sm:justify-between sm:items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} SAFRANOVA SOLUTIONS. All rights reserved.</p>
          <div className="flex items-center justify-center gap-3 my-2 sm:my-0">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-700">·</span>
            <Link to="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="mt-2 sm:mt-0">
            Professional Engineering Services · BIM &amp; CAD Solutions · Technical Academy
          </p>
        </div>
      </div>
    </footer>
  );
};
