import React from 'react';
import { motion } from 'framer-motion';

interface TrainingCtaProps {
  onOpenEnquiry?: () => void;
}

export const TrainingCta: React.FC<TrainingCtaProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="max-w-7xl mx-auto px-space-xl py-14">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6 }}
        className="relative bg-gradient-to-r from-secondary-fixed via-blue-100 to-secondary-fixed text-on-secondary-fixed-variant p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-8 shadow-lg border border-secondary/20 overflow-hidden"
      >
        {/* Ambient background sparkle */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 max-w-2xl text-center md:text-left relative z-10">
          <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-white/80 px-3 py-1 rounded-full shadow-sm">
            Fast-Track Your Engineering Career
          </span>
          <h2 className="font-headline-lg text-on-secondary-fixed text-2xl sm:text-3xl font-extrabold leading-tight">
            Develop High-Value Skills for the Global Industry
          </h2>
          <p className="font-body-md text-on-secondary-fixed-variant leading-relaxed text-sm sm:text-base">
            Equip yourself with high-demand technical capabilities and gain hands-on exposure to LOD 400 BIM workflows through our industry-certified academy programs.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center md:justify-end flex-shrink-0 relative z-10">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="bg-primary hover:bg-neutral-800 text-on-primary px-7 py-3.5 rounded-xl font-label-lg transition-all shadow-md font-semibold inline-flex items-center space-x-2"
            href="#courses"
          >
            <span>Explore Courses</span>
            <span className="material-symbols-outlined text-sm">school</span>
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onOpenEnquiry}
            className="bg-brand-blue hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl font-label-lg transition-all shadow-md font-semibold cursor-pointer inline-flex items-center space-x-2"
          >
            <span>Contact Admissions</span>
            <span className="material-symbols-outlined text-sm">mail</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
