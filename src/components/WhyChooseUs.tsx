import React from 'react';
import { SectionReveal, StaggerContainer, StaggerItem, HoverCard } from './motion/MotionWrapper';

export const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      icon: 'verified',
      title: 'Technical Expertise',
      description:
        'Multidisciplinary engineering proficiency spanning MEP design, LOD 400 BIM modeling, and CAD production adhering to recognized industry codes.',
    },
    {
      icon: 'task_alt',
      title: 'Quality-Focused Delivery',
      description:
        'Structured internal review workflows, clash matrices, and detailed drawing verification to minimize site rework and coordination conflicts.',
    },
    {
      icon: 'school',
      title: 'Industry-Oriented Training',
      description:
        'Curricula developed around practical software exercises, real project datasets, and current industry engineering workflows.',
    },
    {
      icon: 'hub',
      title: 'Integrated Solutions',
      description:
        'A unified partner delivering professional engineering documentation, specialized workforce training, and custom digital technology under one roof.',
    },
  ];

  return (
    <section id="why-choose" className="bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header (Section 10) */}
        <SectionReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
              Our Advantages
            </span>
            <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
              Why Choose Safranova Solutions?
            </h2>
            <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
              We combine rigorous technical standards with practical execution to deliver dependable engineering outcomes and industry-ready skills.
            </p>
          </div>
        </SectionReveal>

        {/* 4 Concise Benefits (Section 10) */}
        <StaggerContainer staggerChildren={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item, idx) => (
            <StaggerItem key={idx} className="h-full">
              <HoverCard
                yLift={-6}
                className="bg-brand-cardBg p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/40 transition-all space-y-3 h-full group"
              >
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white group-hover:scale-105 transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <h3 className="font-bold text-base sm:text-lg text-brand-primaryText group-hover:text-brand-blue transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  {item.description}
                </p>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
