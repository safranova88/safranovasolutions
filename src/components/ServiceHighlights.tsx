import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { StaggerContainer, StaggerItem, HoverCard } from './motion/MotionWrapper';

export const ServiceHighlights: React.FC = () => {
  const navigate = useNavigate();

  const highlights = [
    {
      icon: 'engineering',
      title: 'Engineering Services',
      description: 'Specialized Mechanical (HVAC), Electrical, and Plumbing design, system calculations, and layouts.',
      link: '/services#mep-services',
    },
    {
      icon: 'domain',
      title: 'BIM & CAD Solutions',
      description: 'Multidisciplinary 3D BIM coordination, clash resolution, and accurate 2D engineering drafting.',
      link: '/services#bim-services',
    },
    {
      icon: 'school',
      title: 'Industry-Oriented Training',
      description: 'Hands-on practical training designed around industrial engineering workflows and software tools.',
      link: '/courses',
    },
    {
      icon: 'terminal',
      title: 'IT & Digital Solutions',
      description: 'Full-stack software development, web and mobile platforms, and modern cloud deployment services.',
      link: '/services#it-services',
    },
  ];

  const handleCardClick = (link: string) => {
    navigate(link);
  };

  return (
    <section className="bg-brand-mainBg py-12 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        <StaggerContainer
          staggerChildren={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((item, idx) => (
            <StaggerItem key={idx} className="h-full">
              <div
                role="link"
                tabIndex={0}
                aria-label={`Learn more about ${item.title}`}
                onClick={() => handleCardClick(item.link)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(item.link);
                  }
                }}
                className="h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-xl"
              >
                <HoverCard
                  yLift={-6}
                  className="bg-brand-cardBg p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-brand-blue/60 transition-all flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center mb-4 group-hover:bg-brand-blue group-hover:text-white group-hover:scale-105 transition-all duration-300">
                      <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    </div>
                    <Link
                      to={item.link}
                      onClick={(e) => e.stopPropagation()}
                      className="block font-bold text-base sm:text-lg text-brand-primaryText mb-2 group-hover:text-brand-blue transition-colors"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <Link
                    to={item.link}
                    onClick={(e) => e.stopPropagation()}
                    className="text-brand-blue text-xs sm:text-sm font-semibold inline-flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </Link>
                </HoverCard>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
