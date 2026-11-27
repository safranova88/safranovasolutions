import React from 'react';
import { SectionReveal, StaggerContainer, StaggerItem, HoverCard } from './motion/MotionWrapper';

interface FinalCtaProps {
  onOpenEnquiry?: (category?: string) => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="bg-brand-mainBg py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
      <div className="max-w-6xl mx-auto text-center space-y-12">
        {/* Section Header (Section 13) */}
        <SectionReveal direction="up">
          <div className="max-w-3xl mx-auto space-y-3">
            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
              Start a Conversation
            </span>
            <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
              Let's Build Your Next Project Together
            </h2>
            <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
              Whether you need engineering services, technical training, or digital solutions, connect with Safranova Solutions to discuss your requirements.
            </p>
          </div>
        </SectionReveal>

        {/* 3 Distinct Enquiry Options (Section 13) */}
        <StaggerContainer staggerChildren={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Option 1: Engineering Services */}
          <StaggerItem className="h-full">
            <HoverCard
              yLift={-6}
              className="bg-brand-cardBg p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/40 transition-all flex flex-col justify-between space-y-5 h-full group"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white group-hover:scale-105 transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl">engineering</span>
                </div>
                <h3 className="font-bold text-lg text-brand-primaryText group-hover:text-brand-blue transition-colors">
                  Engineering Services
                </h3>
                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  Need BIM, MEP, or CAD solutions? Connect with our technical team for drawing and modeling support.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry?.('Engineering Services')}
                  className="w-full py-2.5 px-4 bg-brand-blue hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  Request a Consultation
                </button>
              </div>
            </HoverCard>
          </StaggerItem>

          {/* Option 2: Technical Training */}
          <StaggerItem className="h-full">
            <HoverCard
              yLift={-6}
              className="bg-brand-cardBg p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/40 transition-all flex flex-col justify-between space-y-5 h-full group"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white group-hover:scale-105 transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl">school</span>
                </div>
                <h3 className="font-bold text-lg text-brand-primaryText group-hover:text-brand-blue transition-colors">
                  Technical Training
                </h3>
                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  Looking for engineering or IT courses? Explore our curriculum and practical software lab programs.
                </p>
              </div>
              <div>
                <a
                  href="#courses"
                  className="w-full block text-center py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-brand-primaryText rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer border border-gray-300"
                >
                  Explore Courses
                </a>
              </div>
            </HoverCard>
          </StaggerItem>

          {/* Option 3: IT Solutions */}
          <StaggerItem className="h-full">
            <HoverCard
              yLift={-6}
              className="bg-brand-cardBg p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/40 transition-all flex flex-col justify-between space-y-5 h-full group"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white group-hover:scale-105 transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl">terminal</span>
                </div>
                <h3 className="font-bold text-lg text-brand-primaryText group-hover:text-brand-blue transition-colors">
                  IT Solutions
                </h3>
                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  Need a website, mobile application, or other digital solution? Discuss your software development needs.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry?.('IT Services')}
                  className="w-full py-2.5 px-4 bg-brand-navy hover:bg-gray-800 text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  Discuss Your Project
                </button>
              </div>
            </HoverCard>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
};
