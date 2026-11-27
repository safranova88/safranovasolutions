import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionReveal } from './motion/MotionWrapper';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      category: 'Engineering Services Client',
      quote:
        'Safranova Solutions provided detailed BIM clash coordination and LOD 400 shop drawing deliverables for our commercial project. Their systematic coordination review significantly minimized site layout conflicts.',
      author: 'R. K. Ramanathan',
      role: 'BIM Coordinator',
    },
    {
      category: 'Training Academy Graduate',
      quote:
        'The hands-on MEP Revit and HVAC design program at Safranova Solutions gave me direct practical experience with real drafting standards, load calculations, and equipment modeling that I use daily in my engineering career.',
      author: 'Anitha S.',
      role: 'Junior MEP Design Engineer',
    },
    {
      category: 'IT Services Client',
      quote:
        'Their development team helped us build a reliable web application with custom calculation tools and database integration. The project was delivered on schedule with clear technical documentation.',
      author: 'M. V. Sundaram',
      role: 'Operations Management',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        {/* Section Header (Section 12) */}
        <SectionReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
              Client &amp; Student Feedback
            </span>
            <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
              What Our Clients and Students Say
            </h2>
            <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
              Feedback from businesses, contractors, and graduates who have engaged our engineering services and training programs.
            </p>
          </div>
        </SectionReveal>

        {/* Testimonial Card with Animated Slide Transitions */}
        <div className="bg-brand-mainBg p-8 sm:p-10 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <span className="bg-brand-navy text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded inline-block shadow-sm">
                {testimonials[activeIndex].category}
              </span>

              <p className="text-brand-primaryText text-base sm:text-lg font-medium leading-relaxed italic min-h-[72px]">
                "{testimonials[activeIndex].quote}"
              </p>

              <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-brand-primaryText text-base">
                    {testimonials[activeIndex].author}
                  </div>
                  <div className="text-xs sm:text-sm text-brand-secondaryText">
                    {testimonials[activeIndex].role}
                  </div>
                </div>

                {/* Slider Controls (Section 12) */}
                <div className="flex items-center space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Testimonial"
                    className="w-9 h-9 rounded-lg border border-gray-300 hover:bg-white text-brand-primaryText flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">chevron_left</span>
                  </motion.button>

                  <div className="flex space-x-1.5">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        aria-label={`Go to testimonial ${i + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          activeIndex === i ? 'w-6 bg-brand-blue' : 'w-2 bg-gray-300 hover:bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Testimonial"
                    className="w-9 h-9 rounded-lg bg-brand-blue hover:bg-blue-700 text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                  >
                    <span className="material-symbols-outlined text-lg">chevron_right</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
