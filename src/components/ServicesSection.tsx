import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionReveal, HoverCard } from './motion/MotionWrapper';

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'all' | 'mep' | 'bim' | 'solidworks' | 'it'>('all');

  const services = [
    {
      id: 'mep',
      targetHash: '#mep-services',
      category: 'mep',
      title: 'MEP Engineering',
      tag: 'Mechanical, Electrical & Plumbing',
      description:
        'Comprehensive mechanical, electrical, and plumbing engineering designs, calculations, and spatial coordination.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC4rFNO4kk6Dsr4wDivLJx8Kh2w1NrM4lXSDY7iVNvT4EEiIcubwMw4DMhWvwTYiNRXKPOdlvdjhXthkE9YKBIWywCxdrerWhQfUSupZjT7Xr1EYbf_LGDEIvE23RJ1SQe7fTj_5FkBhS6uG7PnZqjhA1vuLi-iV_rLSqB8WRL0pvVFA6cPoDYKMBEPZx4KPlJeYK4WKvCUCIGABktuSfW0GAkVAtyIjdbOXp_JgBG44-i2i5u3hJC3_w',
      highlights: [
        'HVAC Design, Load Calculations & Duct Layouts',
        'LV & ELV Electrical Distribution Systems',
        'Water Supply & Public Health Drainage Layouts',
        'Energy Conservation & Compliance Audits',
      ],
    },
    {
      id: 'bim',
      targetHash: '#bim-services',
      category: 'bim',
      title: 'BIM Services',
      tag: 'Building Information Modeling',
      description:
        'Advanced multidisciplinary Building Information Modeling for pre-construction clash resolution and coordinated models.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAvOY9EwYbjsl7nFML95vPtFXhkaGTjLmXyjDWdy2ElU0GhQVH6MOP3IG1Zo36dL_uwisBfEgKC5D2MHApIOtRRQJx2UlFy8kbQYKkjUdn8m-Gq8S-HHKP6Fco3tsAMBbDV8gJAKQknFbrIskRgxh6GWqHM5VkL1sNY-KY2dxHO2bIBVmTf0QDMBM7irIXfHDlzAuhjGkQgIo5ijOhHjMGQyzi1jCWRdh_rw2Q2ruo_pz-NYJ2gLqFVyA',
      highlights: [
        '3D BIM Modeling (LOD 200 to LOD 500)',
        'Multidisciplinary Clash Detection & Resolution',
        'Shop Drawings & Spool Generation',
        'As-Built Facilities Documentation (ISO 19650)',
      ],
    },
    {
      id: 'solidworks',
      targetHash: '#solidworks-services',
      category: 'solidworks',
      title: 'SOLIDWORKS Services',
      tag: '3D Modeling & Product Design',
      description:
        'Precision mechanical engineering, parametric 3D product modeling, ASME Y14.5 manufacturing drafting, and comprehensive FEA simulation.',
      image:
        '/images/solidworks_showcase.jpg',
      highlights: [
        '3D Parametric Part & Assembly Modeling',
        'Sheet Metal, Weldments & Mold Design',
        'FEA Stress, Thermal & Motion Simulation',
        'Production Drawings & ASME Y14.5 GD&T',
      ],
    },
    {
      id: 'it',
      targetHash: '#it-services',
      category: 'it',
      title: 'IT & Digital Solutions',
      tag: 'Custom Software & Cloud',
      description:
        'Enterprise technology solutions supporting web applications, mobile platforms, and engineering cloud integrations.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAEISo3J9KtHHMR9qzzMXbPEpDgYajlzh3TAJLoipv8SgoYDXHB6kFdM2koPxORKPeBPDf4ikbjmoRNWtXzUFbKNfBh5qKspXoYA5ffXn5DFisfXE4Hj7PaBLf3Uu2Hbylh6rVQpUwi7HANigpOQ8TkD6tOveuBXghqYJpdBo-N9e6ICeltaOGghJCVal0juDqfTppkB124gh_nO5XR3lI_0oI8McHvEJdwBKtEd_oN8IWoPYd0Fk0m8w',
      highlights: [
        'Web Application Design & Full-Stack Development',
        'Cross-Platform Mobile App Development',
        'Cloud Infrastructure & API Integrations',
        'Engineering Data Management Solutions',
      ],
    },
  ];

  const filteredServices =
    activeFilter === 'all' ? services : services.filter((s) => s.category === activeFilter);

  const handleCardNavigate = (targetHash: string) => {
    navigate(`/services${targetHash}`);
  };

  return (
    <section id="services" className="bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header (Section 6) */}
        <SectionReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
              Our Core Capabilities
            </span>
            <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
              Professional Engineering Services
            </h2>
            <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
              Explore our engineering design, BIM coordination, SOLIDWORKS mechanical modeling, and technology solutions.
            </p>

            {/* Functional Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {[
                { label: 'All Services', val: 'all' },
                { label: 'MEP Engineering', val: 'mep' },
                { label: 'BIM Services', val: 'bim' },
                { label: 'SOLIDWORKS Services', val: 'solidworks' },
                { label: 'IT Services', val: 'it' },
              ].map((tab) => (
                <motion.button
                  key={tab.val}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(tab.val as any)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeFilter === tab.val
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'bg-gray-100 text-brand-secondaryText hover:text-brand-primaryText hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* 4 Consistent Service Cards with smooth layout animation */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <div
                  role="link"
                  tabIndex={0}
                  aria-label={`Explore ${service.title} on Services page`}
                  onClick={() => handleCardNavigate(service.targetHash)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardNavigate(service.targetHash);
                    }
                  }}
                  className="h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-xl"
                >
                  <HoverCard
                    yLift={-6}
                    className="bg-brand-cardBg rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:border-brand-blue/60 transition-all flex flex-col justify-between h-full group"
                  >
                    <div>
                      {/* Service Image (Clickable Link) */}
                      <Link
                        to={`/services${service.targetHash}`}
                        onClick={(e) => e.stopPropagation()}
                        className="block relative h-48 overflow-hidden bg-gray-100"
                        tabIndex={-1}
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-medium px-2.5 py-0.5 rounded">
                          {service.tag}
                        </span>
                        <h3 className="absolute bottom-3 left-3 right-3 font-bold text-white text-base sm:text-lg group-hover:text-brand-cyan transition-colors">
                          {service.title}
                        </h3>
                      </Link>

                      <div className="p-5 space-y-3">
                        <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                          {service.description}
                        </p>

                        <div className="pt-2 border-t border-gray-100">
                          <div className="text-[11px] font-bold text-brand-primaryText uppercase tracking-wider mb-2">
                            Key Highlights:
                          </div>
                          <ul className="space-y-1.5 text-xs text-brand-primaryText">
                            {service.highlights.map((item, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <span className="text-brand-blue font-bold text-xs mt-0.5">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <Link
                        to={`/services${service.targetHash}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectService) onSelectService(service.title);
                        }}
                        className="w-full py-2.5 px-4 rounded-lg bg-gray-100 group-hover:bg-brand-blue group-hover:text-white text-brand-primaryText text-xs font-semibold transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <span>Explore Services</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </Link>
                    </div>
                  </HoverCard>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
