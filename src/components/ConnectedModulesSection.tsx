import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionReveal, StaggerContainer, StaggerItem, HoverCard } from './motion/MotionWrapper';

export type CurrentModule =
  | 'home'
  | 'about'
  | 'services'
  | 'courses'
  | 'projects-products'
  | 'contact';

interface ConnectedModulesSectionProps {
  currentModule: CurrentModule;
  className?: string;
}

interface ModuleLinkItem {
  id: CurrentModule;
  tag: string;
  title: string;
  description: string;
  href: string;
  icon: string;
  accentColor: string;
}

export const ConnectedModulesSection: React.FC<ConnectedModulesSectionProps> = ({
  currentModule,
  className = '',
}) => {
  // All 6 distinct module cards
  const allModules: ModuleLinkItem[] = [
    {
      id: 'about',
      tag: 'Leadership & Vision',
      title: 'About Safranova Solutions',
      description:
        'Discover our leadership, technical capabilities, core values, and collaborative philosophy.',
      href: '/about',
      icon: 'domain',
      accentColor: 'text-secondary',
    },
    {
      id: 'services',
      tag: 'Consultancy & Design',
      title: 'Engineering Services',
      description:
        'Explore comprehensive BIM coordination, MEP engineering calculations, and CAD drafting.',
      href: '/services',
      icon: 'architecture',
      accentColor: 'text-secondary',
    },
    {
      id: 'courses',
      tag: 'Technical Academy',
      title: 'Courses & Training',
      description:
        'Practical hands-on skill development in MEP building systems, full-stack IT, and SOLIDWORKS.',
      href: '/courses',
      icon: 'school',
      accentColor: 'text-secondary',
    },
    {
      id: 'projects-products',
      tag: 'Portfolio & Assets',
      title: 'Projects & Products',
      description:
        'Review demonstrated engineering case studies, parametric BIM libraries, and software utilities.',
      href: '/projects-products',
      icon: 'widgets',
      accentColor: 'text-secondary',
    },
    {
      id: 'contact',
      tag: 'Direct Consultation',
      title: 'Contact Us',
      description:
        'Connect directly with our engineering consultants, instructors, and technical advisors.',
      href: '/contact',
      icon: 'contact_support',
      accentColor: 'text-secondary',
    },
  ];

  // Filter out the current module so visitors only see related modules to explore next
  const relatedModules = allModules.filter((m) => m.id !== currentModule);

  return (
    <section className={`py-16 sm:py-20 bg-surface-container-low border-t border-outline-variant/60 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionReveal direction="up" className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3.5 py-1 rounded-full inline-block border border-secondary/20">
            Connected Ecosystem
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Explore Related Solutions &amp; Pathways
          </h2>
          <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed">
            Seamlessly navigate between our engineering consultancy, technical training academy, project showcases, and communication channels.
          </p>
        </SectionReveal>

        {/* Responsive Grid of Connected Modules */}
        <StaggerContainer
          staggerChildren={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {relatedModules.slice(0, 4).map((mod) => (
            <StaggerItem key={mod.id}>
              <HoverCard
                yLift={-5}
                className="bg-surface-container-lowest h-full rounded-2xl border border-outline-variant/60 p-6 shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded">
                      {mod.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-surface-container text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl">{mod.icon}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-on-surface mb-2 group-hover:text-secondary transition-colors">
                    {mod.title}
                  </h3>

                  <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                    {mod.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant/40">
                  <Link
                    to={mod.href}
                    className="text-xs font-bold text-secondary inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Explore Module</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default ConnectedModulesSection;
