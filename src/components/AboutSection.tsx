import React from 'react';
import { SectionReveal, StaggerContainer, StaggerItem, HoverCard } from './motion/MotionWrapper';

interface AboutSectionProps {
  onLearnMore?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMore }) => {
  return (
    <section id="about" className="bg-brand-mainBg py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: One High-Quality Engineering Image (Section 9) */}
          <div className="lg:col-span-6">
            <SectionReveal direction="left">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg bg-white p-2 group hover:border-brand-blue/40 transition-colors">
                <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8RSdVRk2JfDLXTrGBEKcDwVi3t6-a0PlRdXfAAE5bBp2du0ccb-ggCNDSRtMdEHSy5EpvdvLE39NQ89shwyiyzkUmoOBsr-nzWgcMuXcDD2K-rx5yWN8sygycSsr4nuCH7CV9nPGoCuvzhy6tbRTA_-s6eVTnaHEcXkdGebAUWjM-C6PtEvkZRl4vm46LlhIFygWoeFxi6BWpweKqMObIqYXpnFJuB2KUG0tVuiASICblNMrBDQuY3w"
                    alt="Safranova Solutions Consultation and BIM Coordination"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right Column: Narrative & 3 Highlight Areas (Section 9) */}
          <div className="lg:col-span-6 space-y-6">
            <SectionReveal direction="right">
              <div className="space-y-3">
                <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
                  Company Overview
                </span>
                <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
                  About Safranova Solutions
                </h2>
                <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
                  Safranova Solutions provides engineering design, BIM and CAD solutions, technical training, and IT services. We aim to combine practical engineering knowledge with industry-oriented learning to support businesses, students, and professionals.
                </p>
              </div>
            </SectionReveal>

            {/* Three Structured Areas (Section 9) */}
            <StaggerContainer staggerChildren={0.1} className="space-y-4 pt-2">
              <StaggerItem>
                <HoverCard yLift={-4} className="flex items-start space-x-3.5 p-3.5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-xl">engineering</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-brand-primaryText">
                      Engineering Expertise
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed mt-0.5">
                      Professional engineering design, BIM coordination, and CAD solutions adhering to recognized industry drafting and modeling standards.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              <StaggerItem>
                <HoverCard yLift={-4} className="flex items-start space-x-3.5 p-3.5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-xl">school</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-brand-primaryText">
                      Practical Learning
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed mt-0.5">
                      Technical training focused on practical skills, real-world project simulations, and industry-relevant engineering software suites.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              <StaggerItem>
                <HoverCard yLift={-4} className="flex items-start space-x-3.5 p-3.5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-xl">terminal</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-brand-primaryText">
                      Digital Solutions
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed mt-0.5">
                      Web development, mobile applications, and customized technology services tailored for commercial and engineering operations.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>

            {/* Learn More Button (Section 9) */}
            <SectionReveal direction="up" delay={0.2}>
              <div className="pt-2">
                <a
                  href="/about"
                  className="bg-brand-navy hover:bg-gray-800 text-white px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors inline-flex items-center space-x-2 shadow-sm cursor-pointer hover:shadow-md"
                >
                  <span>Learn More About Us</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
