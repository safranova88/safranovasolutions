import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      style={{ backgroundColor: '#131B2E' }}
      className="relative text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-gray-800"
    >
      {/* Blueprint Grid Texture Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Subtle Cyan Technical Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4FC3E8]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#0051D5]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline & Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-5 text-left"
        >
          {/* Small Introductory Label (Section 4) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded text-xs font-bold text-[#4FC3E8] uppercase tracking-wider shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#4FC3E8] animate-pulse" />
            <span>ENGINEERING | BIM | CAD | TECHNOLOGY</span>
          </motion.div>

          {/* Main Headline (Section 4) - High Contrast & Crisp */}
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] tracking-tight leading-[1.15] text-white">
            Engineering Excellence.{' '}
            <span className="text-[#4FC3E8] block mt-1">Practical Learning.</span>{' '}
            <span className="text-[#60A5FA] block mt-1">Digital Innovation.</span>
          </h1>

          {/* Supporting Description (Section 4) */}
          <p className="text-slate-200 max-w-2xl text-base sm:text-lg leading-relaxed font-normal pt-1">
            Safranova Solutions delivers professional BIM, MEP, and CAD solutions, industry-oriented technical training, and modern IT services to support businesses and aspiring professionals.
          </p>

          {/* Action Buttons (Section 4) */}
          <div className="flex flex-wrap gap-4 pt-3 w-full sm:w-auto">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#services"
              className="bg-[#0051D5] hover:bg-blue-600 text-white px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold shadow-lg shadow-blue-900/40 transition-colors inline-flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Explore Our Services</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#courses"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold transition-colors inline-flex items-center justify-center space-x-2 cursor-pointer backdrop-blur-sm"
            >
              <span>Explore Courses</span>
              <span className="material-symbols-outlined text-sm text-[#4FC3E8]">school</span>
            </motion.a>
          </div>

          {/* Technical Workflow Tags */}
          <div className="pt-6 border-t border-white/15">
            <div className="text-[11px] text-slate-300 font-bold tracking-wider uppercase mb-2.5">
              Core Technical Competencies:
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-200">
              {['MEP Design', 'BIM Coordination', 'CAD Drafting', 'Technical Training', 'IT Solutions'].map((tag, idx) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + idx * 0.08 }}
                  className="bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1 rounded transition-colors"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Relevant Engineering BIM Model Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#080D19]/80 p-2 sm:p-3 hover:border-[#4FC3E8]/50 transition-colors"
          >
            {/* Top technical card header */}
            <div className="flex items-center justify-between px-2 pb-2 text-[11px] text-slate-300 font-mono">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>LOD 400 BIM MODEL</span>
              </span>
              <span className="text-[#4FC3E8]">ISO 19650</span>
            </div>

            {/* Image container: crops out the top screenshot navbar */}
            <div className="aspect-[4/3] rounded-xl overflow-hidden relative bg-[#080D19] group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC43N7onzaja_bhb1UG7osgKnagonsfpolSY826Cd9t_VXTOVYER4dR-PltNsjtp4NrrfzXYmK13W01QiUoAkiUBt0Nbj21E7nrPAoYNm6T5wLQ4Mar-1ZZB2FT5mgVUpO0_g7zWHzTtdWzCNcSQCf44mfn-hZ_xVfgOtMnDG8dSG3aFM83qnSeegtAMLdn6LN713RlRBGPdUtSRxXHRYmxe0hap5c41ZN2syocWVYY2jLOEMQx8ugpPQ"
                alt="Safranova Solutions BIM and MEP Engineering Model"
                className="w-full h-full object-cover object-[center_70%] scale-110 group-hover:scale-115 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="bg-[#0051D5] text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded inline-block shadow-sm">
                  MEP Coordination &amp; Clash Resolution
                </span>
                <p className="text-xs text-slate-200 mt-1 font-medium">
                  HVAC Ducting, Electrical Trays &amp; Chilled Water Piping
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
