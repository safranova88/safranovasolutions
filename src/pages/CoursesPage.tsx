import React, { useState } from 'react';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { BackToTop } from '../components/BackToTop';
import { TopBar } from '../components/TopBar';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EnquiryModal } from '../components/EnquiryModal';
import { SecureSyllabusModal } from '../components/SecureSyllabusModal';
import {
  PageTransition,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  MotionSection,
} from '../components/motion/MotionWrapper';
import { ConnectedModulesSection } from '../components/ConnectedModulesSection';

export const CoursesPage: React.FC = () => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState('Technical Training Programs');
  const [activeSyllabus, setActiveSyllabus] = useState<'hvac' | 'fire-fighting' | 'lv' | 'elv' | 'plumbing' | 'drainage' | 'solidworks' | 'web-dev' | 'mobile-dev' | null>(null);

  const handleOpenEnquiry = (subjectTitle?: string) => {
    if (subjectTitle) setEnquirySubject(subjectTitle);
    setEnquiryOpen(true);
  };

  return (
    <PageTransition className="bg-surface text-on-surface font-body-md antialiased selection:bg-secondary selection:text-white min-h-screen flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Top Information Bar */}
      <TopBar />

      {/* Shared Header (Active state on Courses, direct link without dropdown) */}
      <Header
        activePage="courses"
        onOpenEnquiry={() => handleOpenEnquiry('Technical Training Inquiries')}
      />

      <main className="flex-grow">
        {/* =========================================================================
            SECTION 1: HERO SECTION
            Design matching exact mockup reference:
            - Integrated Breadcrumbs: Home > Courses
            - Pill Tag: 🎓 SKILL FOR A BRIGHTER TOMORROW
            - Headline: Industry-Oriented Engineering & IT Courses
            - Subtitle: Learn practical skills in BIM, MEP, CAD, SOLIDWORKS, and IT with expert guidance...
            - Buttons: View Courses (white pill), Get Course Details (dark glass pill)
            - Dot grid matrix accent
            - Bottom Category Cards Grid:
              1. BIM Courses
              2. MEP Courses
              3. SOLIDWORKS Courses (Red icon)
              4. IT Courses
              5. Mobile App Development
              6. Web Development
            - Right column: Floating wall badges (BIM, MEP, SOLIDWORKS, Web, Mobile) and "Learn Practice Build Grow"
            ========================================================================= */}
        <MotionSection direction="blur-in" className="relative courses-hero-bg text-on-primary-container pt-8 pb-16 sm:pt-12 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[580px] lg:min-h-[640px] flex items-center">
          <div className="relative max-w-7xl mx-auto z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* Left Column: Breadcrumbs, Badge, Headline, Subtitle, CTA buttons, and Category Cards */}
              <div className="lg:col-span-8 xl:col-span-8 space-y-6">

                {/* Integrated Breadcrumb Navigation */}
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-medium">
                  <a href="/" className="hover:text-white transition-colors">Home</a>
                  <span className="material-symbols-outlined text-[14px] text-slate-500">chevron_right</span>
                  <span className="text-white font-semibold">Courses</span>
                </div>

                <SectionReveal direction="up" className="space-y-5">
                  {/* Category Pill Tag */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d2238]/80 text-[#38bdf8] border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                    <span className="material-symbols-outlined text-sm text-[#38bdf8]">school</span>
                    <span>SKILL FOR A BRIGHTER TOMORROW</span>
                  </div>

                  {/* Two-Tone Headline */}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-headline-lg font-bold text-white tracking-tight leading-[1.15]">
                    Industry-Oriented <br />
                    <span className="text-[#38bdf8]">Engineering &amp; IT</span> Courses
                  </h1>

                  {/* Subtitle */}
                  <p className="text-sm sm:text-base md:text-lg text-slate-300 font-body-lg leading-relaxed max-w-xl">
                    Learn practical skills in BIM, MEP, CAD, SOLIDWORKS, and IT with expert guidance, hands-on training, and real-world projects to build your future.
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href="#courses-list"
                      className="px-6 py-3.5 bg-white text-slate-900 font-label-lg rounded-xl hover:bg-slate-100 transition-all cursor-pointer font-bold shadow-lg hover:shadow-cyan-500/20 inline-flex items-center gap-2.5 group"
                    >
                      <span>View Courses</span>
                      <span className="material-symbols-outlined text-base text-secondary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Course Syllabus & Enrolment Details')}
                      className="px-6 py-3.5 border border-white/25 bg-[#0c1a2e]/80 hover:bg-[#12243d] text-white font-label-lg rounded-xl transition-all cursor-pointer font-semibold inline-flex items-center gap-2.5 backdrop-blur-sm shadow-md"
                    >
                      <span>Get Course Details</span>
                      <span className="material-symbols-outlined text-base text-slate-300">format_list_bulleted</span>
                    </button>
                  </div>
                </SectionReveal>

                {/* Bottom 6 Category Cards Row with Dot Grid */}
                <div className="pt-6 sm:pt-8 flex items-center gap-4 sm:gap-6">
                  {/* Left Dot Matrix Accent */}
                  <div className="hidden sm:grid grid-cols-4 gap-2 opacity-30 pointer-events-none select-none flex-shrink-0">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    ))}
                  </div>

                  {/* 5 Category Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 w-full">

                    {/* 2. MEP Courses */}
                    <a
                      href="#mep-courses"
                      className="p-3 sm:p-3.5 rounded-xl bg-[#091526]/80 hover:bg-[#0e213c] border border-white/10 hover:border-cyan-400/50 backdrop-blur-md transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer shadow-sm hover:shadow-cyan-500/10 hover:-translate-y-1"
                    >
                      <span className="material-symbols-outlined text-2xl text-cyan-400 group-hover:scale-110 transition-transform">settings</span>
                      <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white leading-tight">
                        MEP<br />Courses
                      </span>
                    </a>

                    {/* 3. SOLIDWORKS Courses (Red Icon) */}
                    <a
                      href="#solidworks-course"
                      className="p-3 sm:p-3.5 rounded-xl bg-[#091526]/80 hover:bg-[#0e213c] border border-white/10 hover:border-red-400/50 backdrop-blur-md transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer shadow-sm hover:shadow-red-500/10 hover:-translate-y-1"
                    >
                      <span className="material-symbols-outlined text-2xl text-red-500 group-hover:scale-110 transition-transform">deployed_code</span>
                      <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white leading-tight">
                        SOLIDWORKS<br />Courses
                      </span>
                    </a>

                    {/* 4. IT Courses */}
                    <a
                      href="#it-courses"
                      className="p-3 sm:p-3.5 rounded-xl bg-[#091526]/80 hover:bg-[#0e213c] border border-white/10 hover:border-cyan-400/50 backdrop-blur-md transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer shadow-sm hover:shadow-cyan-500/10 hover:-translate-y-1"
                    >
                      <span className="material-symbols-outlined text-2xl text-cyan-400 group-hover:scale-110 transition-transform">code</span>
                      <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white leading-tight">
                        IT<br />Courses
                      </span>
                    </a>

                    {/* 5. Mobile App Development */}
                    <a
                      href="#it-courses"
                      className="p-3 sm:p-3.5 rounded-xl bg-[#091526]/80 hover:bg-[#0e213c] border border-white/10 hover:border-cyan-400/50 backdrop-blur-md transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer shadow-sm hover:shadow-cyan-500/10 hover:-translate-y-1"
                    >
                      <span className="material-symbols-outlined text-2xl text-cyan-400 group-hover:scale-110 transition-transform">smartphone</span>
                      <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white leading-tight">
                        Mobile App<br />Development
                      </span>
                    </a>

                    {/* 6. Web Development */}
                    <a
                      href="#it-courses"
                      className="p-3 sm:p-3.5 rounded-xl bg-[#091526]/80 hover:bg-[#0e213c] border border-white/10 hover:border-cyan-400/50 backdrop-blur-md transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer shadow-sm hover:shadow-cyan-500/10 hover:-translate-y-1"
                    >
                      <span className="material-symbols-outlined text-2xl text-cyan-400 group-hover:scale-110 transition-transform">desktop_windows</span>
                      <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white leading-tight">
                        Web<br />Development
                      </span>
                    </a>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </MotionSection>

        {/* Quick Anchor Target */}
        <div id="courses-list" className="scroll-mt-16" />

        {/* =========================================================================
            SECTION 2: MEP COURSES SECTION
            Heading: MEP Engineering Courses
            Three categories:
            1. MECHANICAL:
               - HVAC Design
               - Fire Fighting Systems
            2. ELECTRICAL:
               - LV Systems
               - ELV Systems
            3. PLUMBING:
               - Water Supply Systems
               - Drainage Systems
            Each card contains:
            - Relevant image or icon
            - Course title
            - Short description
            - Enquire About This Course button
            ========================================================================= */}
        <MotionSection id="mep-courses" direction="flip-up" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16">
          <SectionReveal direction="up" className="mb-14">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
              COURSE CATEGORY A
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight mt-3 mb-2">
              MEP design drafting and modeling (BIM) Courses
            </h2>
            <p className="text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Explore specialized technical learning across mechanical climate control, electrical power networks, and public health water distribution systems.
            </p>
          </SectionReveal>

          <div className="space-y-16">
            {/* 1. MECHANICAL CATEGORY */}
            <div>
              <SectionReveal direction="up" className="flex items-center gap-3 mb-6 pb-3 border-b border-outline-variant/60">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">ac_unit</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-on-surface">
                    Mechanical Courses
                  </h3>
                  <span className="text-xs text-on-surface-variant">
                    Heating, ventilation, air conditioning, and fire protection engineering
                  </span>
                </div>
              </SectionReveal>

              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Course 1: HVAC Design */}
                <StaggerItem className="h-full">
                  <HoverCard yLift={-5} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                    <div>
                      <div className="relative h-56 overflow-hidden bg-gray-100">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDILxeI-jKvhQBQ_2WKM5kf7KrhwT-4q_cD4LYHZ8-MYOCdkwSUiZ6NHTzzI26-0q9yeLuojEUFrsl3bUC15f_osj1lQRpJYuxksXIku3h1E9AkoAftansRt88074h1tc7ozcO5WONJ9SnNTVVQqkAeuJCi8bVpbmdGDyq_Z_sAbiN1KR7JDNULxXmn7NWYQ_4V0q1-2xba8ckjz9UfTuaTK1fxLuLLSQEqo8kuvIn-D4rY7nyF84jZ7A"
                          alt="HVAC design and thermal equipment modeling"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                          MECHANICAL
                        </span>
                        <h4 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                          HVAC
                        </h4>
                      </div>

                      <div className="p-6 space-y-3">
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          Study the fundamental principles of heating, ventilation, and air conditioning system sizing, psychrometric analysis, duct routing, and equipment selection for commercial and residential buildings.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-mono text-on-surface-variant">
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Heat Load Concepts</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Duct Sizing</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Air Distribution</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveSyllabus('hvac')}
                          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-brand-blue border border-slate-200 hover:border-blue-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                          aria-label="View HVAC Course Syllabus"
                        >
                          <span className="material-symbols-outlined text-base text-brand-blue group-hover/syl:scale-110 transition-transform">menu_book</span>
                          <span>Syllabus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEnquiry('MEP Course - HVAC Design')}
                          className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                        >
                          <span>Enquire</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>

                {/* Course 2: Fire Fighting Systems */}
                <StaggerItem className="h-full">
                  <HoverCard yLift={-5} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                    <div>
                      <div className="relative h-56 overflow-hidden bg-gray-100">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyhYK2bTVrg5Fd-MaUAiyRln9tvtpFRtw-aG_IC3sYnoF9ubcwiiTPzwgesJZeG6uHQDNBbXUIM2aRdhY2hCjv3JkS4pgsn0iXZL7pRt-hzQY3EL2rz8whDDCDvlnsbZ3GhIjQ0icGtwirha12sXkyM5K54swEy9RqZ-DKUOwV4L9kjvYHySP-K3G_oV_ePzRP2-CN4Jpm7b1E2O1b2Kg-b2jlzZvZQ17sp-Wio51344OccibvYsfWkQ"
                          alt="Fire fighting systems piping and safety equipment"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                          MECHANICAL
                        </span>
                        <h4 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                          Fire Fighting Systems
                        </h4>
                      </div>

                      <div className="p-6 space-y-3">
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          Learn the core fundamentals of building fire defense design, including automatic sprinkler networks, fire hydrant circuits, standpipes, and basic gaseous suppression principles.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-mono text-on-surface-variant">
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Sprinkler Networks</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Hydrant Circuits</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Pump Room Layouts</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveSyllabus('fire-fighting')}
                          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-800 hover:text-red-700 border border-slate-200 hover:border-red-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                          aria-label="View Fire Fighting Course Syllabus"
                        >
                          <span className="material-symbols-outlined text-base text-red-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                          <span>Syllabus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEnquiry('MEP Course - Fire Fighting Systems')}
                          className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                        >
                          <span>Enquire</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* 2. ELECTRICAL CATEGORY */}
            <div>
              <SectionReveal direction="up" className="flex items-center gap-3 mb-6 pb-3 border-b border-outline-variant/60">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">bolt</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-on-surface">
                    Electrical Courses
                  </h3>
                  <span className="text-xs text-on-surface-variant">
                    Power distribution, electrical panels, automation, and communication systems
                  </span>
                </div>
              </SectionReveal>

              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Course 3: LV Systems */}
                <StaggerItem className="h-full">
                  <HoverCard yLift={-5} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                    <div>
                      <div className="relative h-56 overflow-hidden bg-gray-100">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmqQXROrpdflpPwbI3Spu78MxZ4M4Z7eZLqMasisBd1ru6lV_hl_8I0f66zHC-e_JAH35D8AJ3vI37ftAfdfYW76ga_B7vyzyYKwJ46VFjAwd5MflA0hjCwpC2tDo193JS9daexsJ0WSne4gel9uhxlw4qo4n43-nHd9USN9UaFA-HBiSDnZgH3NLZE4SIEneCu6zsVMHrTWFom3cxjSAjhWbCDHGm_pknUxL50QJEMfkUZqJHTa_afw"
                          alt="Low voltage electrical distribution panels and switchgear"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                          ELECTRICAL
                        </span>
                        <h4 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                          LV Systems
                        </h4>
                      </div>

                      <div className="p-6 space-y-3">
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          Understand Low Voltage power distribution fundamentals, including main switchboards, panel board schedules, cable tray sizing, circuit protection, and illumination design concepts.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-mono text-on-surface-variant">
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Switchboard Layouts</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Cable Sizing</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Panel Schedules</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveSyllabus('lv')}
                          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-800 hover:text-amber-800 border border-slate-200 hover:border-amber-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                          aria-label="View LV Systems Course Syllabus"
                        >
                          <span className="material-symbols-outlined text-base text-amber-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                          <span>Syllabus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEnquiry('MEP Course - LV Systems')}
                          className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                        >
                          <span>Enquire</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>

                {/* Course 4: ELV Systems */}
                <StaggerItem className="h-full">
                  <HoverCard yLift={-5} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                    <div>
                      <div className="relative h-56 overflow-hidden bg-gray-100">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI8u0fOjwwLt7WZuAVRhqJToCJxN9D96xg5aIdfZwKgeXOa6HcnD6qLMev-RGsRZt5wEzvBwkRQtIp1wKcS6DuWYazHzas15_XgQuhqRz0X2GQLyOl2NGYCIJEev8C7ivDBOw4HIzOvTqlgZQ1z0-TWCZppYYKHtN4FRhkzjagUsib_YI06AA3GM6_W5mLA3RExWFkk5wyOMh_L4UpHCq4L5Kj62tqcefMeDGptRcEPs61u0sXn_JPTQ"
                          alt="Extra low voltage cabling and automation equipment"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                          ELECTRICAL
                        </span>
                        <h4 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                          ELV Systems
                        </h4>
                      </div>

                      <div className="p-6 space-y-3">
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          Study Extra Low Voltage and communication systems, covering addressable fire alarm layouts, CCTV camera positioning, access control architectures, and Building Management Systems (BMS).
                        </p>
                        <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-mono text-on-surface-variant">
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Fire Alarm Layouts</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">CCTV &amp; Access</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">BMS Automation</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveSyllabus('elv')}
                          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-violet-50 text-slate-800 hover:text-violet-800 border border-slate-200 hover:border-violet-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                          aria-label="View ELV Systems Course Syllabus"
                        >
                          <span className="material-symbols-outlined text-base text-violet-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                          <span>Syllabus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEnquiry('MEP Course - ELV Systems')}
                          className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                        >
                          <span>Enquire</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* 3. PLUMBING CATEGORY */}
            <div>
              <SectionReveal direction="up" className="flex items-center gap-3 mb-6 pb-3 border-b border-outline-variant/60">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">water_drop</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-on-surface">
                    Plumbing Courses
                  </h3>
                  <span className="text-xs text-on-surface-variant">
                    Water supply, hydraulic pumps, drainage pipework, and sanitary systems
                  </span>
                </div>
              </SectionReveal>

              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Course 5: Water Supply Systems */}
                <StaggerItem className="h-full">
                  <HoverCard yLift={-5} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                    <div>
                      <div className="relative h-56 overflow-hidden bg-gray-100">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1lvBe5CIoWLy-HvBnZdlgXF8HFK7iMevRAsz-4BBdIL7RCM9ujdsJQP_awm3jpAmNf9gSsJE4k4d_pfh3y6oZCg8nmbGKcMcJEgbJTNNIBaHZqoJ60fd0cT5PnT7sxyWMmdupfE8tAhGInG5AJ2LgoikUnxJjSb_E4u7Ktd0X4i1werZF_Vz-1v-9ATQmha68YimrMOn_Oe-luXJl3_LWy4zoRD3kMJl7GnUS6-W-NQYHzi64gpjQCg"
                          alt="Water supply distribution pipework and hydro-pneumatic booster pumping"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                          PLUMBING
                        </span>
                        <h4 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                          Water Supply Systems
                        </h4>
                      </div>

                      <div className="p-6 space-y-3">
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          Explore domestic cold and hot water distribution concepts, hydro-pneumatic booster system configurations, overhead storage tanks, and pipe sizing principles.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-mono text-on-surface-variant">
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Booster Pumping</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Water Storage</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Pipe Network Sizing</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveSyllabus('plumbing')}
                          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-cyan-50 text-slate-800 hover:text-cyan-800 border border-slate-200 hover:border-cyan-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                          aria-label="View Plumbing & Water Supply Course Syllabus"
                        >
                          <span className="material-symbols-outlined text-base text-cyan-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                          <span>Syllabus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEnquiry('MEP Course - Water Supply Systems')}
                          className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                        >
                          <span>Enquire</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>

                {/* Course 6: Drainage Systems */}
                <StaggerItem className="h-full">
                  <HoverCard yLift={-5} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                    <div>
                      <div className="relative h-56 overflow-hidden bg-gray-100">
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAvk2nsRn7dugRWL4EOi91WcZSHuUTz5gQ-zCedNABAtfi0GO1NxD2qYE9qIZavTbm0Fet950qS9lTP9x-UyGwnsYSwwfjRMuBznTDnVH8RG5D7pnSyIIEgOZcKbYYvtftpyz3YwWTVyrlvDYFpzEX6ftpsqzuq1F1g788MOICsJsR7y1aEdtO1cdU0hWFcm0rpu72OeEZpikWmVZHsm1p0EavfW4wGcgTmqsT6D7_BQyiJl1MtOVeHw"
                          alt="Drainage and sanitary waste piping systems"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                          PLUMBING
                        </span>
                        <h4 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                          Drainage Systems
                        </h4>
                      </div>

                      <div className="p-6 space-y-3">
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          Learn the fundamental engineering of sanitary drainage schemes, soil and waste pipe stacks, vent piping, rainwater harvesting, and building sewer connections.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-mono text-on-surface-variant">
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Soil &amp; Waste Stacks</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Vent Schemes</span>
                          <span className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/40">Stormwater &amp; Rainwater</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveSyllabus('drainage')}
                          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-800 hover:text-teal-800 border border-slate-200 hover:border-teal-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                          aria-label="View Drainage Systems Course Syllabus"
                        >
                          <span className="material-symbols-outlined text-base text-teal-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                          <span>Syllabus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEnquiry('MEP Course - Drainage Systems')}
                          className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                        >
                          <span>Enquire</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 3: IT COURSES SECTION
            Heading: IT Courses
            Exactly two courses:
            1. WEBSITE DEVELOPMENT
               Description: Learn the fundamentals of designing and developing
               websites and web applications.
            2. MOBILE APP DEVELOPMENT
               Description: Explore the fundamentals of designing and developing
               mobile applications.
            Different, relevant visuals for both.
            ========================================================================= */}
        <MotionSection id="it-courses" direction="scale" className="bg-surface-container-low py-20 px-4 sm:px-6 lg:px-8 border-y border-outline-variant/40 scroll-mt-16">
          <div className="max-w-7xl mx-auto">
            <SectionReveal direction="up" className="mb-14">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
                COURSE CATEGORY B
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight mt-3 mb-2">
                IT Courses
              </h2>
              <p className="text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Build foundational understanding in software, digital application structures, responsive design, and user interfaces.
              </p>
            </SectionReveal>

            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Course 1: Website Development */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative h-64 overflow-hidden bg-gray-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtREQbn94OG9JuGgM1vkskIh4tjb736z3CBOK3Vt4A85RaOJtt6IG0YC3x7L6iwfrW2bn-tOtxRFV7otf9h2yB7pOsaQ1fK4gJKdskkJht6OEbqGPVBEmAFhRvKmqAgdCI3wVLfYyarre7qn1oKLV-NKcRnOS55oudEK1OPijzjyawqWdfbGKl-yo4LowMfruWY6r64mZZs1HLYSwew_6eHqls6KLbIOqHzLYBybVHj8BUMRV3tKCQPQ"
                        alt="Website development interface and frontend coding screen"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 text-brand-cyan text-[11px] font-semibold px-2.5 py-1 rounded">
                        IT COURSE 01
                      </span>
                      <h3 className="absolute bottom-3 left-4 right-4 text-xl sm:text-2xl font-bold text-white tracking-tight">
                        Website Development
                      </h3>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Learn the fundamentals of designing and developing websites and web applications.
                      </p>

                      <div className="pt-2 border-t border-outline-variant/40 space-y-2">
                        <div className="text-xs font-bold text-on-surface uppercase tracking-wider">
                          Learning Focus Areas:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface">
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">web</span>
                            <span>Web Layout Structure</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">devices</span>
                            <span>Responsive Web Design</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">palette</span>
                            <span>UI / UX Principles</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">dns</span>
                            <span>Web Publishing Basics</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveSyllabus('web-dev')}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-800 hover:text-indigo-800 border border-slate-200 hover:border-indigo-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                        aria-label="View Website Development Course Syllabus"
                      >
                        <span className="material-symbols-outlined text-base text-indigo-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                        <span>Syllabus</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenEnquiry('IT Course - Website Development')}
                        className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                      >
                        <span>Enquire</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Course 2: Mobile App Development */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative h-64 overflow-hidden bg-gray-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2uvROGSK9mgVpWkcdxDss_iTHvcacVzewP_vByr1RscrzFRoHqH9sBkxLFj7NkBpgxhpYRBWwRC04AHd7mZMcFKz8G1n6ikyj9A_xCH0oCmQsT8c2qf1vDZMwTIEWap-jbQv3peGK8LY-gYmHwji_qar8Un8g0mvtJyDmUI_lN0UBXF13YGID01eXhTYHXtDBfuac9pvI3hDGOX1VWa02F3vjCJa3_BH2ykz_qQ3yaZEZCrGUj6LqMQ"
                        alt="Mobile application UI design and development on smartphone and tablet"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 text-brand-cyan text-[11px] font-semibold px-2.5 py-1 rounded">
                        IT COURSE 02
                      </span>
                      <h3 className="absolute bottom-3 left-4 right-4 text-xl sm:text-2xl font-bold text-white tracking-tight">
                        Mobile App Development
                      </h3>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Explore the fundamentals of designing and developing mobile applications.
                      </p>

                      <div className="pt-2 border-t border-outline-variant/40 space-y-2">
                        <div className="text-xs font-bold text-on-surface uppercase tracking-wider">
                          Learning Focus Areas:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface">
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">smartphone</span>
                            <span>Mobile Screen Layouts</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">touch_app</span>
                            <span>Touch User Experience</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">view_stream</span>
                            <span>App Navigation Patterns</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-base">build</span>
                            <span>App Architecture Concepts</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveSyllabus('mobile-dev')}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 border border-slate-200 hover:border-emerald-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group/syl"
                        aria-label="View Mobile App Development Course Syllabus"
                      >
                        <span className="material-symbols-outlined text-base text-emerald-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                        <span>Syllabus</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenEnquiry('IT Course - Mobile App Development')}
                        className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-md"
                      >
                        <span>Enquire</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 4: SOLIDWORKS COURSE SECTION
            Heading: SOLIDWORKS Course
            Subheading: 3D Design and Mechanical Modeling
            Description: Explore 3D modeling and mechanical design concepts using SOLIDWORKS.
            Relevant visual + Enquire About This Course button.
            ========================================================================= */}
        <MotionSection id="solidworks-course" direction="skew-up" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16">
          <SectionReveal direction="up" className="mb-14">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
              COURSE CATEGORY C
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight mt-3 mb-1">
              SOLIDWORKS Course
            </h2>
            <p className="text-sm sm:text-base font-semibold text-secondary">
              3D Design and Mechanical Modeling
            </p>
          </SectionReveal>

          <SectionReveal direction="up">
            <HoverCard yLift={-4} className="bg-white rounded-3xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg transition-all">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                {/* Left Column: Relevant SOLIDWORKS Visual */}
                <div className="lg:col-span-6 h-72 sm:h-96 relative overflow-hidden bg-gray-100">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCmWd_dg_28nOSGmH0m1kvi9ieYt7W7b41ffG0ztkfLko_0AhHRku5Gmylo17esm2A2DsBrNfUR5BfC85EOVzYjvELRf0DOoPJ9wrEoBPzXdBxdvcV1jRbszTksFebpxoy5nTr46JnHzOEXz1jm5IqgaUC6H3JO70PCe7y8uHos6CihElQRXWmo6RuOVvL9skNufhRi7UooCpMxVkqVBR80_JqxU_e-KVbEVQ9t3OqZRk7lqJK5FVZtA"
                    alt="SOLIDWORKS 3D mechanical part modeling and assembly visualization"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                  <span className="absolute top-4 left-4 bg-brand-navy/90 text-brand-cyan text-xs font-semibold px-3 py-1 rounded-full">
                    Mechanical Modeling
                  </span>
                </div>

                {/* Right Column: Information & Enquire Button */}
                <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 space-y-5 text-left">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight mb-2">
                      SOLIDWORKS 3D Mechanical Modeling
                    </h3>
                    <p className="text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
                      Explore 3D modeling and mechanical design concepts using SOLIDWORKS.
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-outline-variant/40">
                    <div className="text-xs font-bold text-on-surface uppercase tracking-wider">
                      Core Course Topics:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface">
                      <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-base">view_in_ar</span>
                        <span>Part &amp; Feature Modeling</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-base">handyman</span>
                        <span>Mechanical Assembly Design</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-base">draw</span>
                        <span>2D Production Drafting</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-base">precision_manufacturing</span>
                        <span>Parametric Dimensions</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveSyllabus('solidworks')}
                      className="py-3.5 px-6 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-800 hover:text-rose-900 border border-slate-200 hover:border-rose-300 text-xs sm:text-sm font-semibold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer group/syl"
                      aria-label="View SOLIDWORKS Course Syllabus"
                    >
                      <span className="material-symbols-outlined text-base text-rose-600 group-hover/syl:scale-110 transition-transform">menu_book</span>
                      <span>View Syllabus</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Course - SOLIDWORKS 3D Design')}
                      className="w-full sm:w-auto py-3.5 px-8 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Enquire About This Course</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </HoverCard>
          </SectionReveal>
        </MotionSection>

        {/* =========================================================================
            SECTION 5: WHY CHOOSE OUR COURSES SECTION
            Heading: Develop Skills for Your Future
            Include these general benefits:
            - Multiple technical learning options
            - Engineering and IT learning opportunities
            - Opportunities to develop relevant technical skills
            - Learning paths for students interested in technology
            ========================================================================= */}
        {/* =========================================================================
            SECTION 5: WHY CHOOSE OUR COURSES SECTION
            Heading: Develop Skills for Your Future
            Include these general benefits:
            - Multiple technical learning options
            - Engineering and IT learning opportunities
            - Opportunities to develop relevant technical skills
            - Learning paths for students interested in technology
            ========================================================================= */}
        <MotionSection id="benefits" direction="diagonal-left" className="bg-surface-container-low py-20 px-4 sm:px-6 lg:px-8 border-y border-outline-variant/40">
          <div className="max-w-7xl mx-auto">
            <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
                LEARNING ADVANTAGES
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight">
                Develop Skills for Your Future
              </h2>
              <p className="text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
                Focused training programs structured to help learners build fundamental technical capabilities in engineering design and modern digital solutions.
              </p>
            </SectionReveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Benefit 1 */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 sm:p-7 rounded-2xl bg-white border border-outline-variant shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">category</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Multiple technical learning options
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Choose from distinct technical subjects including mechanical, electrical, plumbing, web design, mobile applications, and 3D modeling.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Benefit 2 */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 sm:p-7 rounded-2xl bg-white border border-outline-variant shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">hub</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Engineering and IT learning opportunities
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Broaden your understanding across both physical infrastructure engineering concepts and modern digital technology applications.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Benefit 3 */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 sm:p-7 rounded-2xl bg-white border border-outline-variant shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">psychology</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Opportunities to develop relevant technical skills
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Gain exposure to essential technical methodologies, engineering calculations, and structured software development fundamentals.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Benefit 4 */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 sm:p-7 rounded-2xl bg-white border border-outline-variant shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">route</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Learning paths for students interested in technology
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Structured course modules designed to support students and learners eager to explore engineering and digital design careers.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 6: WHO CAN APPLY SECTION
            Heading: Who Can Explore These Courses?
            Include:
            - Diploma students
            - Engineering students
            - B.Sc. students
            - Beginners interested in engineering or IT
            ========================================================================= */}
        <MotionSection id="who-can-apply" direction="flip-left" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16">
          <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
              AUDIENCE &amp; ELIGIBILITY
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight">
              Who Can Explore These Courses?
            </h2>
            <p className="text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
              Our training programs are designed to be accessible to enthusiastic learners from various academic backgrounds.
            </p>
          </SectionReveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Audience 1: Diploma students */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm text-center space-y-3 hover:border-secondary transition-colors h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-secondary mx-auto flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-3xl">school</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface">
                    Diploma students
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mt-2">
                    Polytechnic and diploma students seeking to strengthen their practical technical knowledge in building services, drafting, or software.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Audience 2: Engineering students */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm text-center space-y-3 hover:border-secondary transition-colors h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-secondary mx-auto flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-3xl">engineering</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface">
                    Engineering students
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mt-2">
                    Undergraduate students in mechanical, electrical, civil, or computer disciplines eager to understand real-world engineering concepts.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Audience 3: B.Sc. students */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm text-center space-y-3 hover:border-secondary transition-colors h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-secondary mx-auto flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-3xl">science</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface">
                    B.Sc. students
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mt-2">
                    Science graduates (Computer Science, IT, Physics, Mathematics) looking to enter technical software and engineering design fields.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Audience 4: Beginners */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm text-center space-y-3 hover:border-secondary transition-colors h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-secondary mx-auto flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-3xl">lightbulb</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface">
                    Beginners interested in engineering or IT
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mt-2">
                    Individuals with a keen interest in technical building systems, software coding, or 3D mechanical modeling seeking structured guidance.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </MotionSection>

        {/* =========================================================================
            SECTION 7: COURSE ENQUIRY SECTION
            Heading: Find the Right Course for Your Future
            Description: Contact our team to learn more about course content,
            duration, fees, schedules, and enrolment.
            Buttons: Enquire About Courses, Contact Us
            ========================================================================= */}
        <MotionSection id="course-enquiry" direction="flip-right" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16">
          <SectionReveal direction="scale">
            <div className="relative rounded-3xl overflow-hidden bg-primary-container text-on-primary-container p-8 sm:p-12 lg:p-16 border border-white/10 shadow-xl text-center">
              {/* Ambient Background Accents */}
              <div className="absolute top-0 right-1/4 w-80 h-80 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-brand-cyan text-xs font-semibold uppercase tracking-wider inline-block border border-white/10">
                  COURSE ENQUIRIES &amp; ADMISSIONS
                </span>

                {/* Exact Heading */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-headline-lg font-bold text-white tracking-tight leading-tight">
                  Find the Right Course for Your Future
                </h2>

                {/* Exact Description */}
                <p className="text-base sm:text-lg text-inverse-primary font-body-lg leading-relaxed max-w-2xl mx-auto">
                  Contact our team to learn more about course content, duration, fees, schedules, and enrolment.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry('Course Content & Schedule Inquiry')}
                    className="px-8 py-3.5 bg-white text-primary font-label-lg rounded-xl hover:bg-surface-container font-bold shadow-md hover:shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>Enquire About Courses</span>
                    <span className="material-symbols-outlined text-sm">school</span>
                  </button>
                  <a
                    href="/#contact"
                    onClick={() => handleOpenEnquiry('Direct Contact - Course Admissions')}
                    className="px-8 py-3.5 border border-inverse-primary text-inverse-primary font-label-lg rounded-xl hover:bg-white/10 transition-all font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Contact Us</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>

                {/* Quick Contact Information */}
                <div className="pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6 text-xs text-slate-300">
                  <a href="https://maps.app.goo.gl/TNMHHoZjGkNKaZVy9" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-brand-cyan text-base">location_on</span>
                    <span>Melapalayam, Tirunelveli, Tamil Nadu, India</span>
                  </a>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-cyan text-base">mail</span>
                    <span>admin@safranovasolutions.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-cyan text-base">call</span>
                    <a href="tel:+916385814018" className="hover:text-white transition-colors">+91 63858 14018</a>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </MotionSection>

        {/* Connected Modules Gateway - connects all pages together seamlessly */}
        <ConnectedModulesSection currentModule="courses" />
      </main>

      {/* Shared Footer (Reused existing component) */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Interactive Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultSubject={enquirySubject}
      />

      {/* Secure Syllabus Modal (HVAC & Fire Fighting with Anti-Screenshot protection) */}
      <SecureSyllabusModal
        isOpen={activeSyllabus !== null}
        onClose={() => setActiveSyllabus(null)}
        courseType={activeSyllabus || 'hvac'}
        onOpenEnquiry={(subj) => handleOpenEnquiry(subj)}
      />
    </PageTransition>
  );
};

export default CoursesPage;
