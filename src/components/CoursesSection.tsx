import React from 'react';
import { SectionReveal, StaggerContainer, StaggerItem, HoverCard } from './motion/MotionWrapper';

interface CoursesSectionProps {
  onSelectCourse?: (courseTitle: string) => void;
  onEnquireCourse?: (courseTitle: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onSelectCourse,
  onEnquireCourse,
}) => {
  const courses = [
    {
      id: 'mep-courses',
      title: 'MEP Engineering Courses',
      tag: 'Mechanical, Electrical & Plumbing',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDyhYK2bTVrg5Fd-MaUAiyRln9tvtpFRtw-aG_IC3sYnoF9ubcwiiTPzwgesJZeG6uHQDNBbXUIM2aRdhY2hCjv3JkS4pgsn0iXZL7pRt-hzQY3EL2rz8whDDCDvlnsbZ3GhIjQ0icGtwirha12sXkyM5K54swEy9RqZ-DKUOwV4L9kjvYHySP-K3G_oV_ePzRP2-CN4Jpm7b1E2O1b2Kg-b2jlzZvZQ17sp-Wio51344OccibvYsfWkQ',
      description:
        'Structured training covering real-world HVAC design, electrical distribution calculations, and plumbing layout engineering.',
      subjects: [
        'Mechanical: HVAC Design, Heat Load Calculations, Duct Sizing',
        'Electrical: LV Distribution, Panel Schedules, ELV Systems',
        'Plumbing: Water Supply, Drainage & Fire Hydrant Layouts',
      ],
      software: 'Autodesk Revit MEP, AutoCAD, Hourly Analysis Program (HAP)',
    },
    {
      id: 'it-courses',
      title: 'IT & Software Courses',
      tag: 'Full-Stack & Mobile Development',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAtREQbn94OG9JuGgM1vkskIh4tjb736z3CBOK3Vt4A85RaOJtt6IG0YC3x7L6iwfrW2bn-tOtxRFV7otf9h2yB7pOsaQ1fK4gJKdskkJht6OEbqGPVBEmAFhRvKmqAgdCI3wVLfYyarre7qn1oKLV-NKcRnOS55oudEK1OPijzjyawqWdfbGKl-yo4LowMfruWY6r64mZZs1HLYSwew_6eHqls6KLbIOqHzLYBybVHj8BUMRV3tKCQPQ',
      description:
        'Practical coding and software architecture programs covering responsive web development and mobile application building.',
      subjects: [
        'Full-Stack Web Development (Frontend & Backend APIs)',
        'Cross-Platform Mobile Application Development',
        'Database Architecture, Cloud Hosting & CI/CD Basics',
      ],
      software: 'React, Node.js, Express, MongoDB, Git & GitHub',
    },
    {
      id: 'product-courses',
      title: 'Product Design & Analysis Courses',
      tag: 'Mechanical CAD & Simulation',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDILxeI-jKvhQBQ_2WKM5kf7KrhwT-4q_cD4LYHZ8-MYOCdkwSUiZ6NHTzzI26-0q9yeLuojEUFrsl3bUC15f_osj1lQRpJYuxksXIku3h1E9AkoAftansRt88074h1tc7ozcO5WONJ9SnNTVVQqkAeuJCi8bVpbmdGDyq_Z_sAbiN1KR7JDNULxXmn7NWYQ_4V0q1-2xba8ckjz9UfTuaTK1fxLuLLSQEqo8kuvIn-D4rY7nyF84jZ7A',
      description:
        'Hands-on parametric 3D CAD modeling, component assembly design, and mechanical stress analysis workflows.',
      subjects: [
        'Mechanical CAD Modeling & Parametric Assembly',
        '3D Surface Modeling & Product Enclosure Design',
        'Finite Element Stress & Engineering Simulations',
      ],
      software: 'SOLIDWORKS, AutoCAD Mechanical, ANSYS',
    },
  ];

  return (
    <section id="courses" className="bg-brand-mainBg py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header (Section 7) */}
        <SectionReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded inline-block">
              Safranova Solutions Academy
            </span>
            <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-primaryText tracking-tight">
              Build Your Future with Industry-Oriented Courses
            </h2>
            <p className="text-brand-secondaryText text-sm sm:text-base leading-relaxed">
              Develop practical, industry-relevant skills through structured technical training designed around engineering, product design, and technology.
            </p>
          </div>
        </SectionReveal>

        {/* 3 Main Course Cards */}
        <StaggerContainer staggerChildren={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <StaggerItem key={course.id} className="h-full">
              <HoverCard
                yLift={-6}
                id={course.id}
                className="bg-brand-cardBg rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-blue/40 transition-all flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-medium px-2.5 py-0.5 rounded">
                      {course.tag}
                    </span>
                    <h3 className="absolute bottom-3 left-3 right-3 font-bold text-white text-lg">
                      {course.title}
                    </h3>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                      {course.description}
                    </p>

                    <div className="pt-2 border-t border-gray-100 space-y-2">
                      <div className="text-[11px] font-bold text-brand-primaryText uppercase tracking-wider">
                        Main Subjects Covered:
                      </div>
                      <ul className="space-y-1.5 text-xs text-brand-primaryText">
                        {course.subjects.map((sub, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="text-brand-blue font-bold text-xs mt-0.5">•</span>
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-gray-100">
                      <div className="text-[11px] font-bold text-brand-primaryText uppercase tracking-wider mb-1">
                        Software Covered:
                      </div>
                      <p className="text-xs text-brand-secondaryText font-mono">
                        {course.software}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Button: Enquire Now */}
                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => onEnquireCourse?.(course.title)}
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
