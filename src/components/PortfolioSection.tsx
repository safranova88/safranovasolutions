import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionReveal, HoverCard } from './motion/MotionWrapper';

interface PortfolioSectionProps {
  onSelectProject?: (projectTitle: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const projects = [
    {
      category: 'Healthcare',
      title: 'Healthcare Facility MEP & BIM Coordination',
      servicesProvided: 'BIM Modeling (LOD 400), Clash Detection, MEP Shop Drawings',
      description:
        'Multidisciplinary spatial coordination, critical surgical suite HVAC routing, and shop drawing production for a multi-specialty healthcare facility.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAqo-u3CA_sQLk7aGV9omVXF5p_aIhWz8XznOV9dCWHLpKGNEIDiM5xnKd47hiegxAzEH6-0vLjzH2N4eLJb5wANFC9QhRSecyiStAucBkt13VH3iUXtd8mNIBBFIOC0eox6dhm3m64qGNeUtGgKriakp8feeuLgVcUNzK1fkJ-X_3nBadr-7A7Cy0ZQSxRxipZ2R7IzCLHt_OWwdiKhNEg5sGT_kEa5jCh-j7f_KBEirhm8M7BT3R_tg',
    },
    {
      category: 'Infrastructure',
      title: 'Transit Infrastructure Ventilation & Drainage',
      servicesProvided: 'Tunnel Ventilation Layout, 3D Civil Modeling, Emergency Systems',
      description:
        'Geotechnical alignment coordination, mechanical ventilation integration, and auxiliary MEP utility routing for an underground transit corridor.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCpiygsjfRxnDI3EeshFDWOVMoWsy042ZalRVG2B52XrGvMIhSrEdT-mD0_AXvJk1Qoripjor1mBh_TSdrJtd6MFBEA-6cVfELBVoa_fcK_YF2cLt-ENQetXsc7XriJ9d0U4tAqG79lxkIPjpyFXZbSNARBX4twlNTlvu13cgSzCt_oGGw7lkwo6S8l24GhdZ5dae1RSAs2AKBJcNsH16eMfVvN8h4fQK4ZUlQ42ofUDdJsS2dxIoZ1Dw',
    },
    {
      category: 'Commercial',
      title: 'Commercial Office Tower HVAC & Electrical',
      servicesProvided: 'HVAC Load Calculations, Power Distribution, 2D Production Drawings',
      description:
        'Detailed engineering layout of centralized chilled water distribution, air handling units, and emergency power riser designs for a commercial high-rise.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA_2BMcGvEF76nhuhkFg7jupprLCzp3ejvAdL5wIM2WW-PFGLaLVe3_VJwLREUxBW2Vl3tyqp3VL2WxNvB6ZcBEfgrFPdBaoV8dCQRWUE0Oe0YWXM2nz9vA-mQalHxdaRhl0gxgG8nwYa1IdB_qeWLNDfzKjhycE_mOHE6U4Mf7U1k9B0PMGfV4WYlM6-S2Yr7dmOl_H6W1mGpqYgSEa3O7Rt4tf_Iazh27EqCYE19SGYpL6i-6eTgr2w',
    },
    {
      category: 'Industrial',
      title: 'Industrial Process Plant Piping CAD & Spools',
      servicesProvided: 'Isometric Spool Drawings, Structural Supports, 3D CAD Modeling',
      description:
        'Fabrication-ready piping spool generation, bill of materials extraction, and equipment layout detailing for an industrial fluid process facility.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD0gtKlE_dQgUdGeQkPSuWSViFmE_9kO86drwMXjdF52ZrZ6KSCVjG_lWTGbuQp8md9q0nKPuHaxff2XaWDsf-ZPJErls9-Fcsc-KRIQvTxmQ6YuoU68ZJuGnjMQ83coq0mu-CefWnnLJRk0sxYBbY2jg9FyUlWpZV7wPT1rVE0XuW-n9EIrzIDoEHYaLobKo6OZpyAshLLqqEZwk4m7k8iRyzqaNK8rHk_z-OEqkED4glIbaVlJjAkSA',
    },
  ];

  const categories = ['All', 'Commercial', 'Healthcare', 'Infrastructure', 'Industrial'];

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="bg-brand-mainBg py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header (Section 11) */}
        <SectionReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
              Case Studies &amp; Demonstrations
            </span>
            <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
              Our Engineering Project Portfolio
            </h2>
            <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
              Explore selected projects demonstrating our engineering design, BIM coordination, CAD drafting, and related technical capabilities.
            </p>

            {/* Working Category Filters (Section 11) */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'bg-gray-100 text-brand-secondaryText hover:text-brand-primaryText hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Project Cards Grid with smooth layout animation */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj) => (
              <motion.div
                layout
                key={proj.title}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <HoverCard
                  yLift={-6}
                  className="bg-brand-cardBg rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/40 transition-all flex flex-col h-full group"
                >
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-medium px-2.5 py-0.5 rounded">
                      {proj.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="font-bold text-base text-brand-primaryText leading-snug group-hover:text-brand-blue transition-colors">
                        {proj.title}
                      </h3>

                      <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="text-[10px] font-bold text-brand-primaryText uppercase tracking-wider mb-0.5">
                          Services Provided:
                        </div>
                        <p className="text-xs text-brand-blue font-medium">
                          {proj.servicesProvided}
                        </p>
                      </div>

                      <p className="text-xs text-brand-secondaryText leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                  </div>
                </HoverCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
