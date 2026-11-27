import React from 'react';
import { SectionReveal, StaggerContainer, StaggerItem, HoverCard } from './motion/MotionWrapper';

interface ProductsSectionProps {
  onSelectProduct?: (productName: string) => void;
  onEnquireProduct?: (productName: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onSelectProduct,
  onEnquireProduct,
}) => {
  const products = [
    {
      id: 'bim-library',
      title: 'Parametric BIM Component Libraries',
      tag: 'Digital Product Assets',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAKY-3jrOnTd3kOXQMVkqjemJQ2GeiKEuVJhdPTMNH5mcEkBZMqbIK_qSXyvQbHfL93zztkOlklVM16GrPuhEmVd8bNwGgibrfXFc22qeBXj2jSUtRdWy8_oPnbZUrI_9ole_qP-E-kV5m3cjOo78t3oCIAY7WVZhfmsgjswrI64hD5QtHjz2pL7M0hmfpyt6IjDAHF7FtxJ9YC4ySDU96LLU8wwuzPs8PLOEdtbGbUdA1uef9llE5Reg',
      description:
        'Standardized parametric Revit families and 3D MEP equipment models created for manufacturers and architectural specifications.',
      technicalInfo: 'Revit .RFA / .RVT format, LOD 300–400 geometry, embedded metadata and schedule parameters.',
    },
    {
      id: 'product-development',
      title: 'Product Design & Prototyping Services',
      tag: 'Commercial Design Service',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDtDP73Yrrx7tLaQuv-eItsnfU8OZ0aKkY-Oizlka6RHm0kQ6YhXW2k6uEAv18ezaR68iPaZb0EoWKS6ZFxluWO0IO3Al2tcghUJt7-XpGW4QcJh8f8CT7DI4lZCHZDAYZRGK7FZApVD20Ow186l6PfYJOFVa5hDnqKRaH9MHCUGUnc9Z9AAmHqJg55ZeRCOnFTxqiVPGYc4nYZXWyzCH7ylFBfb6kDATjIQ8iY_90MeycZJt2nYa3m8g',
      description:
        'End-to-end mechanical component development, 3D surface modeling, sheet metal enclosure layout, and manufacturing documentation.',
      technicalInfo: 'Parametric 3D solid models, GD&T tolerancing, STEP/IGES export, and fabrication drawings.',
    },
    {
      id: 'custom-tools',
      title: 'Custom Engineering Software Tools',
      tag: 'Digital Engineering Solutions',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBRJYXolH_yGX_u24UANd12--4PTKGK751odz9B69mdXqFUe_av4K6V6aQvWKfQ2L1NoAty6sIPVp8ikWVNFwN7qE9MDOVmSs1mYsqvxrlG8Ybgwx1HFfe9u282uNbpt_C9nwcHPWCRQ-WEtJw9jHM_xxFqvL9unu39qOGaYnlKEA3lu7LLyKEI_lWX1CWiatas2_AWCqMvVcvFv9A5aAL48EpeHnlcg3qIgGvA1Hr7AjprzddtfQ3jRA',
      description:
        'Bespoke web utilities, automated load calculation scripts, and drawing workflow automation tools tailored for engineering teams.',
      technicalInfo: 'Cloud-ready web applications, automated calculation engines, and custom API integrations.',
    },
  ];

  return (
    <section id="products" className="bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header (Section 8) */}
        <SectionReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
              Engineering Products &amp; Solutions
            </span>
            <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
              Products &amp; Product Design Services
            </h2>
            <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
              Commercial product design, parametric BIM component libraries, and custom digital engineering tools engineered for accuracy.
            </p>
          </div>
        </SectionReveal>

        {/* 3 Product Cards */}
        <StaggerContainer staggerChildren={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <HoverCard
                yLift={-6}
                className="bg-brand-cardBg rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/40 transition-all flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-medium px-2.5 py-0.5 rounded">
                      {item.tag}
                    </span>
                    <h3 className="absolute bottom-3 left-3 right-3 font-bold text-white text-lg">
                      {item.title}
                    </h3>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                      {item.description}
                    </p>

                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="text-[11px] font-bold text-brand-primaryText uppercase tracking-wider mb-1">
                        Technical Specifications:
                      </div>
                      <p className="text-xs text-brand-secondaryText leading-snug">
                        {item.technicalInfo}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Button: Enquire Now */}
                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => onEnquireProduct?.(item.title)}
                    className="w-full py-2.5 px-3 rounded-lg bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-colors text-center shadow-sm cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
