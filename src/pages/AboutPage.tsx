import React, { useState, useEffect } from 'react';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { BackToTop } from '../components/BackToTop';
import { TopBar } from '../components/TopBar';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EnquiryModal } from '../components/EnquiryModal';
import { DetailModal } from '../components/DetailModal';
import {
  PageTransition,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  PulseBadge,
  MotionSection,
} from '../components/motion/MotionWrapper';
import { ConnectedModulesSection } from '../components/ConnectedModulesSection';

const companyImages = [
  {
    src: '/images/about_change.jpeg',
    alt: 'Safranova Solutions technical team working on engineering design, BIM, and CAD workstations',
    tag: 'Collaborative Technical Practice',
    description: 'Multi-trade coordination, design review, and digital engineering workflows.',
  },
  {
    src: '/images/about_change_2.jpeg',
    alt: 'Safranova Solutions engineering workstations and training center in action',
    tag: 'Hands-on Technical Facility',
    description: 'Practical industry-standard design labs, development stations, and live project sessions.',
  },
];

export const AboutPage: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState('About Safranova Solutions');
  const [detailModal, setDetailModal] = useState<{
    isOpen: boolean;
    title: string;
    category?: string;
  }>({
    isOpen: false,
    title: '',
    category: '',
  });

  const handleOpenEnquiry = (subject?: string) => {
    if (subject) setEnquirySubject(subject);
    setEnquiryOpen(true);
  };

  const handleOpenDetail = (title: string, category?: string) => {
    setDetailModal({
      isOpen: true,
      title,
      category,
    });
  };

  // Auto-play timer for company image carousel (cycles automatically)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % companyImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageTransition className="bg-surface text-on-surface font-body-md antialiased selection:bg-secondary selection:text-white min-h-screen flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Top Information Bar */}
      <TopBar />

      {/* Shared Header Navigation (Preserves existing navbar with activePage="about") */}
      <Header
        activePage="about"
        onOpenEnquiry={() => handleOpenEnquiry('Company Overview & Services Inquiry')}
      />

      <main className="flex-grow">
        {/* =========================================================================
            SECTION 1: ABOUT US HERO SECTION
            Design matching exact mockup reference:
            - Integrated Breadcrumbs: Home > About Us
            - Pill Tag: 👥 PEOPLE | EXPERTISE | INNOVATION
            - Two-Tone Headline: Driven by People & Purpose
            - Subtitle: Learn about our journey, our vision, our team...
            - Buttons: Our Story (white pill), Meet Our Team (dark glass pill)
            - Bottom 4 Feature Badges:
              1. Beyond Design - We Build Possibilities
              2. Client Focused - Trusted Partnerships
              3. Innovation Driven - Modern Solutions
              4. Sustainable Growth - A Stronger Tomorrow
            ========================================================================= */}
        <MotionSection direction="blur-in" className="relative about-hero-bg text-on-primary-container pt-8 pb-14 sm:pt-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[580px] lg:min-h-[640px] flex items-center">
          <div className="relative max-w-7xl mx-auto z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* Left Column: Breadcrumbs, Badge, Headline, Subtitle, CTA buttons, and Feature Badges */}
              <div className="lg:col-span-8 xl:col-span-7 space-y-6">

                {/* Integrated Breadcrumb Navigation */}
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-medium">
                  <a href="/" className="hover:text-white transition-colors">Home</a>
                  <span className="material-symbols-outlined text-[14px] text-slate-500">chevron_right</span>
                  <span className="text-white font-semibold">About Us</span>
                </div>

                <SectionReveal direction="up" className="space-y-5">
                  {/* Category Pill Tag */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a1e38]/80 text-[#38bdf8] border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                    <span className="material-symbols-outlined text-sm text-[#38bdf8]">groups</span>
                    <span>PEOPLE | EXPERTISE | INNOVATION</span>
                  </div>

                  {/* Two-Tone Headline */}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-headline-lg font-bold text-white tracking-tight leading-[1.12]">
                    Driven by <br />
                    <span className="text-[#38bdf8]">People &amp; Purpose</span>
                  </h1>

                  {/* Subtitle */}
                  <p className="text-sm sm:text-base md:text-lg text-slate-300 font-body-lg leading-relaxed max-w-xl">
                    Learn about our journey, our vision, our team, and our commitment to delivering quality engineering and IT solutions.
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href="#company-intro"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('company-intro')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-6 py-3.5 bg-white text-slate-900 font-label-lg rounded-xl hover:bg-slate-100 transition-all cursor-pointer font-bold shadow-lg hover:shadow-cyan-500/20 inline-flex items-center gap-2.5 group"
                    >
                      <span>Our Story</span>
                      <span className="material-symbols-outlined text-base text-secondary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </a>
                    <a
                      href="#our-team"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('our-team')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-6 py-3.5 border border-white/25 bg-[#0c1a2e]/80 hover:bg-[#12243d] text-white font-label-lg rounded-xl transition-all cursor-pointer font-semibold inline-flex items-center gap-2.5 backdrop-blur-sm shadow-md"
                    >
                      <span>Meet Our Team</span>
                      <span className="material-symbols-outlined text-base text-slate-300">groups</span>
                    </a>
                  </div>
                </SectionReveal>

                {/* Bottom 4 Feature Badges with Dividers */}
                <div className="pt-8 sm:pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10">
                  {/* Feature 1 */}
                  <div className="space-y-1.5 md:border-r md:border-white/10 md:pr-4">
                    <span className="material-symbols-outlined text-2xl text-cyan-400 block">apartment</span>
                    <h3 className="text-sm font-bold text-white tracking-tight">Beyond Design</h3>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-snug">We Build Possibilities</p>
                  </div>

                  {/* Feature 2 */}
                  <div className="space-y-1.5 md:border-r md:border-white/10 md:pr-4">
                    <span className="material-symbols-outlined text-2xl text-cyan-400 block">handshake</span>
                    <h3 className="text-sm font-bold text-white tracking-tight">Client Focused</h3>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-snug">Trusted Partnerships</p>
                  </div>

                  {/* Feature 3 */}
                  <div className="space-y-1.5 md:border-r md:border-white/10 md:pr-4">
                    <span className="material-symbols-outlined text-2xl text-cyan-400 block">lightbulb</span>
                    <h3 className="text-sm font-bold text-white tracking-tight">Innovation Driven</h3>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-snug">Modern Solutions</p>
                  </div>

                  {/* Feature 4 */}
                  <div className="space-y-1.5">
                    <span className="material-symbols-outlined text-2xl text-cyan-400 block">trending_up</span>
                    <h3 className="text-sm font-bold text-white tracking-tight">Sustainable Growth</h3>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-snug">A Stronger Tomorrow</p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 2: COMPANY INTRODUCTION
            - Section Heading: About Our Company
            - Informative two-column layout:
              Left: Company introduction and supporting text.
              Right: Engineering collaboration image (not repeated from Home or Hero).
            - Content accurately reflects draft without inventing history, dates, or false claims.
            ========================================================================= */}
        <MotionSection id="company-intro" direction="skew-up" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight mt-3">
                  About Our Company
                </h2>
              </div>

              {/* Exact Suggested Draft Content */}
              <div className="space-y-4 text-on-surface-variant text-sm sm:text-base leading-relaxed">

                <p>
                  Safranova Solutions focuses on engineering consultancy, BIM and CAD solutions, MEP-related services, and technical training in engineering and information technology, backed by 14 years of industry experience.
                </p>
                <p>
                  Our areas of focus include building services, engineering design, digital solutions, and technical skill development.
                </p>
                <p>
                  Through our engineering and technology-related activities, we aim to support clients and learners in exploring practical solutions relevant to their requirements.
                </p>


              </div>

              {/* Four Focus Pillars */}
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <StaggerItem>
                  <HoverCard yLift={-4} className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/50 h-full">
                    <span className="material-symbols-outlined text-secondary text-2xl mb-1.5 block">
                      domain
                    </span>
                    <h3 className="font-bold text-sm text-on-surface">Building Services</h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-snug">
                      Integrated MEP design, HVAC distribution, and system coordination.
                    </p>
                  </HoverCard>
                </StaggerItem>

                <StaggerItem>
                  <HoverCard yLift={-4} className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/50 h-full">
                    <span className="material-symbols-outlined text-secondary text-2xl mb-1.5 block">
                      layers
                    </span>
                    <h3 className="font-bold text-sm text-on-surface">BIM &amp; CAD Solutions</h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-snug">
                      3D spatial coordination, clash detection, and precision 2D drafting.
                    </p>
                  </HoverCard>
                </StaggerItem>

                <StaggerItem>
                  <HoverCard yLift={-4} className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/50 h-full">
                    <span className="material-symbols-outlined text-secondary text-2xl mb-1.5 block">
                      terminal
                    </span>
                    <h3 className="font-bold text-sm text-on-surface">Digital Solutions</h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-snug">
                      Engineering web platforms, client portals, and mobile utility tools.
                    </p>
                  </HoverCard>
                </StaggerItem>

                <StaggerItem>
                  <HoverCard yLift={-4} className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/50 h-full">
                    <span className="material-symbols-outlined text-secondary text-2xl mb-1.5 block">
                      school
                    </span>
                    <h3 className="font-bold text-sm text-on-surface">Skill Development</h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-snug">
                      Industry-oriented practical technical learning in MEP, IT, and CAD.
                    </p>
                  </HoverCard>
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* Right Column: Engineering Collaboration Multi-Image Carousel */}
            <SectionReveal direction="right" className="relative rounded-2xl overflow-hidden shadow-md border border-outline-variant/60 group">
              <HoverCard
                yLift={-4}
                className="relative h-[380px] sm:h-[460px] overflow-hidden bg-surface-container select-none"
              >
                {/* Images Layer with Crossfade - Natural bright image without dark shadow tint */}
                {companyImages.map((img, idx) => (
                  <div
                    key={img.src}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover brightness-105 contrast-[1.02] group-hover:scale-105 transition-all duration-700"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}

                {/* Top Bar Indicator: Slide counter badge */}
                <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wide shadow-md">
                    <span className="material-symbols-outlined text-xs text-brand-cyan">photo_library</span>
                    <span>{currentImageIndex + 1} / {companyImages.length}</span>
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex((prev) => (prev - 1 + companyImages.length) % companyImages.length);
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg focus:opacity-100 cursor-pointer"
                  aria-label="Previous image"
                >
                  <span className="material-symbols-outlined text-xl">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex((prev) => (prev + 1) % companyImages.length);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg focus:opacity-100 cursor-pointer"
                  aria-label="Next image"
                >
                  <span className="material-symbols-outlined text-xl">chevron_right</span>
                </button>

                {/* Floating Bottom Glass Banner - keeps image 100% bright, crisp & shadow-free */}
                <div className="absolute bottom-4 left-4 right-4 z-30">
                  <div className="bg-slate-950/75 backdrop-blur-md px-4 py-3 rounded-xl border border-white/15 shadow-xl text-white">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                        {companyImages[currentImageIndex].tag}
                      </span>

                      {/* Interactive Slide Dots */}
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {companyImages.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentImageIndex(idx);
                            }}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === currentImageIndex ? 'w-6 bg-cyan-400' : 'w-2 bg-white/40 hover:bg-white/70'
                              }`}
                            aria-label={`Jump to image ${idx + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-slate-100 leading-snug">
                      {companyImages[currentImageIndex].description}
                    </p>
                  </div>
                </div>
              </HoverCard>
            </SectionReveal>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 3: WHO WE ARE
            - Section Heading: Who We Are
            - Three informational cards:
              1. Engineering Solutions (BIM, CAD, MEP-related work)
              2. Technology Solutions (Website development & Mobile app development)
              3. Technical Learning (Training in MEP, IT, SOLIDWORKS)
            ========================================================================= */}
        <MotionSection direction="scale-up" className="py-20 bg-surface-container-low border-t border-outline-variant/60 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionReveal direction="up" className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                Who We Are
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                An overview of our key areas of focus across professional engineering consultancy, modern digital development, and industry-oriented training.
              </p>
            </SectionReveal>

            {/* Three Informational Cards */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Engineering Solutions */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-3xl">architecture</span>
                    </div>
                    <h3 className="text-xl font-bold text-on-surface mb-3 group-hover:text-secondary transition-colors">
                      Engineering Solutions
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                      Highlighting our focus on engineering consultancy, building information modeling (BIM), computer-aided design (CAD), and mechanical, electrical, and plumbing (MEP) coordination work.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/40">
                    <a
                      href="/services"
                      className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                    >
                      <span>View Engineering Services</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Card 2: Technology Solutions */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-3xl">developer_mode</span>
                    </div>
                    <h3 className="text-xl font-bold text-on-surface mb-3 group-hover:text-secondary transition-colors">
                      Technology Solutions
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                      Introducing our digital technology capabilities, including responsive website development, engineering web portals, and cross-platform mobile application development activities.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/40">
                    <a
                      href="/services#it"
                      className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                    >
                      <span>Explore Digital Solutions</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Card 3: Technical Learning */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 shadow-sm hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-3xl">school</span>
                    </div>
                    <h3 className="text-xl font-bold text-on-surface mb-3 group-hover:text-secondary transition-colors">
                      Technical Learning
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                      Presenting our practical technical training opportunities and skill enhancement courses across MEP design disciplines, full-stack IT development, and 3D SOLIDWORKS mechanical modeling.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/40">
                    <a
                      href="/courses"
                      className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                    >
                      <span>Browse Training Courses</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 4: OUR VISION AND MISSION
            - Distinct cards / split layout
            - A. OUR VISION: "To become a trusted name in engineering solutions,
              digital development, and technical learning."
            - B. OUR MISSION: "To support engineering and technology-related needs
              through quality-focused services, practical knowledge, and opportunities
              for technical skill development."
            - Statements kept editable and cleanly presented.
            ========================================================================= */}
        <MotionSection direction="flip-up" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionReveal direction="up" className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              Our Vision and Mission
            </h2>
            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Proposed guiding principles outlining our aspirations for engineering excellence, technical learning, and client trust.
            </p>
          </SectionReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-6} className="bg-gradient-to-br from-surface-container-lowest to-surface-container-low p-8 sm:p-10 rounded-2xl border border-outline-variant/60 shadow-sm flex flex-col justify-between relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full pointer-events-none" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl">visibility</span>
                  </div>
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-2">
                    Aspiration
                  </span>
                  <h3 className="text-2xl font-bold text-on-surface mb-4">Our Vision</h3>
                  <blockquote className="text-base sm:text-lg text-on-surface-variant italic leading-relaxed pl-4 border-l-4 border-secondary">
                    &ldquo;To establish Safranova Solutions as the most economical and high-quality service provider in a global market.&rdquo;
                  </blockquote>
                </div>

              </HoverCard>
            </StaggerItem>

            {/* Mission Card */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-6} className="bg-gradient-to-br from-surface-container-lowest to-surface-container-low p-8 sm:p-10 rounded-2xl border border-outline-variant/60 shadow-sm flex flex-col justify-between relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full pointer-events-none" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl">flag</span>
                  </div>
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-2">
                    Commitment
                  </span>
                  <h3 className="text-2xl font-bold text-on-surface mb-4">Our Mission</h3>
                  <blockquote className="text-base sm:text-lg text-on-surface-variant italic leading-relaxed pl-4 border-l-4 border-secondary">
                    &ldquo;To deliver quality MEP and IT solutions through innovation, excellence, and professional expertise.&rdquo;
                  </blockquote>
                </div>

              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </MotionSection>

        {/* =========================================================================
            SECTION 5: FOUNDER AND LEADERSHIP
            - Section Heading: Meet Our Leadership
            - Supporting Text: "Meet the people who guide the company's direction,
              support its operations, and contribute to its development."
            - Important constraints:
              • Do NOT invent names, biographies, qualifications, years of experience,
                awards, or professional achievements.
              • Do NOT publish fictional people as real company leaders.
              • Use editable placeholder data clearly marked for replacement.
              • Balanced profile cards with neutral profile placeholders.
            ========================================================================= */}
        <MotionSection direction="diagonal-left" className="py-20 bg-surface-container-low border-t border-outline-variant/60 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                Meet Our Leadership
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Meet the people who guide the company&apos;s direction, support its operations, and contribute to its development.
              </p>

              {/* Informative Transparency Notice */}








            </SectionReveal>

            {/* Balanced Leadership Cards */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Profile Card 1: Founder */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/60 shadow-sm p-6 sm:p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-5 mb-5">
                      {/* Founder Photo */}
                      <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-secondary/20 shadow-md shrink-0 bg-surface-container">
                        <img
                          src="/images/founder.png"
                          alt="Saleem Buhari - Founder & Managing Director"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-secondary uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded inline-block">
                          Founder / Management
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-on-surface mt-1">
                          Saleem Buhari
                        </h3>
                        <p className="text-xs text-on-surface-variant font-medium">
                          Founder &amp; Managing Director
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      <p className="italic bg-surface-container-low p-3 rounded-lg border border-outline-variant/40">
                        Guides company strategy, client partnerships, and standards across engineering consultancy and technical learning programs.
                      </p>
                      <div>
                        <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider block mb-1">
                          Core Responsibilities:
                        </span>
                        <p className="text-xs text-on-surface-variant">
                          Strategic Direction · Operational Management · Client Engagement
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-outline-variant/40 flex items-center justify-between">
                    <span className="text-[11px] text-on-surface-variant/60">
                      Leadership &amp; Management
                    </span>
                    <div className="inline-flex items-center gap-1.5 text-xs text-secondary font-medium">
                      <span className="material-symbols-outlined text-sm">verified</span>
                      <span>Safranova Leadership</span>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Profile Card 2: Manager */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/60 shadow-sm p-6 sm:p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-5 mb-5">
                      {/* Manager Photo */}
                      <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-secondary/20 shadow-md shrink-0 bg-surface-container">
                        <img
                          src="/images/manager-franklin.png"
                          alt="Franklin M - Manager"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-secondary uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded inline-block">
                          Management / Operations
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-on-surface mt-1">
                          Franklin M
                        </h3>
                        <p className="text-xs text-on-surface-variant font-medium">
                          Manager
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      <p className="italic bg-surface-container-low p-3 rounded-lg border border-outline-variant/40">
                        Oversees daily operations, project execution, team coordination, and client communication to ensure high service standards.
                      </p>
                      <div>
                        <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider block mb-1">
                          Core Responsibilities:
                        </span>
                        <p className="text-xs text-on-surface-variant">
                          Operations Management · Team Coordination · Project Execution
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-outline-variant/40 flex items-center justify-between">
                    <span className="text-[11px] text-on-surface-variant/60">
                      Operations Management
                    </span>
                    <div className="inline-flex items-center gap-1.5 text-xs text-secondary font-medium">
                      <span className="material-symbols-outlined text-sm">verified</span>
                      <span>Safranova Management</span>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 6: OUR TEAM
            - Section Heading: Our Team
            - Supporting Text: "Explore the people and professional roles that contribute
              to our engineering, technology, and training activities."
            - Presents actual functional departments & capability groups:
              BIM Engineers, MEP Engineers, CAD Designers, Website Developers,
              Mobile App Developers, Technical Trainers.
            - Does NOT invent false staff identities.
            ========================================================================= */}
        <MotionSection id="our-team" direction="right" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
          <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              Our Team
            </h2>
            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Explore the people and professional roles that contribute to our engineering, technology, and training activities.
            </p>
          </SectionReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Team Capability 1: BIM Engineers */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 h-full">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">view_in_ar</span>
                </div>
                <h3 className="font-bold text-base text-on-surface">BIM Engineering Team</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Specialized in multi-discipline 3D BIM modeling, Navisworks clash coordination, LOD 300–400 parameter management, and spatial integration.
                </p>
                <div className="pt-2 text-[11px] text-secondary font-semibold">
                  Key Tools: Autodesk Revit · Navisworks · BIM 360
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Team Capability 2: MEP Engineers */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 h-full">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">settings</span>
                </div>
                <h3 className="font-bold text-base text-on-surface">MEP Engineering Specialists</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Focused on mechanical HVAC load calculations, plumbing and drainage schematics, electrical power distribution, and life-safety systems.
                </p>
                <div className="pt-2 text-[11px] text-secondary font-semibold">
                  Key Areas: HVAC Design · Electrical Power · Public Health Plumbing
                </div>
              </HoverCard>
            </StaggerItem>


            {/* Team Capability 4: Website Developers */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 h-full">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">language</span>
                </div>
                <h3 className="font-bold text-base text-on-surface">Website Developers</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Building responsive web platforms, client portals, and interactive digital interfaces tailored for engineering and technology practices.
                </p>
                <div className="pt-2 text-[11px] text-secondary font-semibold">
                  Tech Stack: React · TypeScript · Tailwind CSS · RESTful APIs
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Team Capability 5: Mobile App Developers */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 h-full">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">phone_iphone</span>
                </div>
                <h3 className="font-bold text-base text-on-surface">Mobile App Developers</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Developing cross-platform mobile utilities for on-site inspection, field punch-list checklists, and mobile technical drawing verification.
                </p>
                <div className="pt-2 text-[11px] text-secondary font-semibold">
                  Focus: Cross-Platform Mobile Apps · On-Site Inspection Tools
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Team Capability 6: Technical Trainers */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 h-full">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">group</span>
                </div>
                <h3 className="font-bold text-base text-on-surface">Technical Trainers</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Delivering practical instruction and hands-on skill development across MEP engineering workflows, IT programming, and 3D SOLIDWORKS CAD.
                </p>
                <div className="pt-2 text-[11px] text-secondary font-semibold">
                  Instruction: MEP Academy · IT Training · SOLIDWORKS
                </div>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </MotionSection>

        {/* =========================================================================
            SECTION 7: OUR EXPERTISE
            - Section Heading: Our Areas of Expertise
            - 6 Major Categories:
              1. BIM Services (links to /services#bim)
              2. MEP Services (links to /services#mep)
              3. Website Development (links to /services#it)
              4. Mobile App Development (links to /services#it)
              5. MEP and IT Training (links to /courses#mep-courses)
              6. SOLIDWORKS Training (links to /courses#solidworks-course)
            ========================================================================= */}
        <MotionSection direction="scale" className="py-20 bg-surface-container-low border-t border-outline-variant/60 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                Our Areas of Expertise
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                A brief overview of our engineering design capabilities, digital technology solutions, and technical learning programs.
              </p>
            </SectionReveal>

            {/* 7 Categories Grid */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Category 1: BIM Services */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl">view_in_ar</span>
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">1. BIM Services</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                      High-precision 3D building information modeling, multi-trade clash detection, and construction data coordination.
                    </p>
                  </div>
                  <a
                    href="/services#bim"
                    className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Explore BIM Services</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </HoverCard>
              </StaggerItem>

              {/* Category 2: MEP Services */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl">hvac</span>
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">2. MEP Services</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                      Comprehensive mechanical HVAC, electrical power distribution, plumbing schematics, and fire protection layouts.
                    </p>
                  </div>
                  <a
                    href="/services#mep"
                    className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Explore MEP Services</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </HoverCard>
              </StaggerItem>

              {/* Category 3: Website Development */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl">code</span>
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">3. Website Development</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                      Modern, responsive engineering web platforms, client collaboration portals, and customized web solutions.
                    </p>
                  </div>
                  <a
                    href="/services#it"
                    className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Explore Web Solutions</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </HoverCard>
              </StaggerItem>

              {/* Category 4: Mobile App Development */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl">smartphone</span>
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">4. Mobile App Development</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                      Cross-platform mobile applications for field inspection, site task management, and mobile drawing verification.
                    </p>
                  </div>
                  <a
                    href="/services#it"
                    className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Explore Mobile Apps</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </HoverCard>
              </StaggerItem>

              {/* Category 5: MEP and IT Training */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl">school</span>
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">5. MEP and IT Training</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                      Hands-on practical training courses covering HVAC, Electrical, Plumbing design, and full-stack software development.
                    </p>
                  </div>
                  <a
                    href="/courses#mep-courses"
                    className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Explore MEP &amp; IT Courses</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </HoverCard>
              </StaggerItem>

              {/* Category 6: SOLIDWORKS Training */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl">view_in_ar</span>
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">6. SOLIDWORKS Training</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                      Professional training in 3D parametric mechanical part modeling, assembly constraints, sheet metal, and production drawings.
                    </p>
                  </div>
                  <a
                    href="/courses#solidworks-course"
                    className="text-xs font-bold text-secondary inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Explore SOLIDWORKS Course</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 8: OUR CORE VALUES
            - Section Heading: Our Core Values
            - 5 Value Cards:
              1. Quality (meets agreed requirements)
              2. Innovation (thoughtful approaches to engineering & technology)
              3. Professionalism (responsible communication & collaboration)
              4. Continuous Learning (development of engineering & IT skills)
              5. Customer Focus (understand requirements & respond appropriately)
            ========================================================================= */}
        <MotionSection direction="flip-right" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionReveal direction="up" className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              Our Core Values
            </h2>
            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Proposed core values shaping our daily operations, collaborative relationships, and commitment to excellence.
            </p>
          </SectionReveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Value 1: Quality */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">verified</span>
                  </div>
                  <h3 className="font-bold text-base text-on-surface">1. Quality</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
                    Focus on delivering work that consistently meets agreed technical requirements and project standards.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Value 2: Innovation */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">lightbulb</span>
                  </div>
                  <h3 className="font-bold text-base text-on-surface">2. Innovation</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
                    Encourage thoughtful approaches to solving complex engineering and digital technology challenges.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Value 3: Professionalism */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">handshake</span>
                  </div>
                  <h3 className="font-bold text-base text-on-surface">3. Professionalism</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
                    Promote responsible communication, transparent coordination, and reliable client collaboration.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Value 4: Continuous Learning */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">auto_stories</span>
                  </div>
                  <h3 className="font-bold text-base text-on-surface">4. Continuous Learning</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
                    Support the ongoing development and enrichment of practical engineering and information technology skills.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Value 5: Customer Focus */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-secondary flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">support_agent</span>
                  </div>
                  <h3 className="font-bold text-base text-on-surface">5. Customer Focus</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
                    Understand project and training requirements deeply and respond with appropriate, tailored solutions.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </MotionSection>

        {/* =========================================================================
            SECTION 9: WHY CHOOSE SKYLINE?
            - Section Heading: Why Choose Skyline?
            - 4 realistic, requirement-focused points:
              1. Multiple Areas of Expertise (engineering, design, software, training)
              2. Engineering and IT Focus (connection between engineering & digital tech)
              3. Learning Opportunities (MEP, IT, SOLIDWORKS courses)
              4. Requirement-Focused Approach (understanding needs before recommending)
            - No invented statistics, customer counts, or false claims.
            ========================================================================= */}
        <MotionSection direction="diagonal-right" className="py-20 bg-surface-container-low border-t border-outline-variant/60 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                Why Choose Safranova Solutions?
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Exploring the practical value and collaborative benefits of our multidisciplinary engineering and technology activities.
              </p>
            </SectionReveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Point 1: Multiple Areas of Expertise */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 shadow-sm flex items-start gap-5 h-full">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-2xl">hub</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Multiple Areas of Expertise
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Our capabilities span engineering consultancy, 3D BIM coordination, precision 2D CAD drafting, custom software development, and specialized technical training under one dedicated provider.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Point 2: Engineering and IT Focus */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 shadow-sm flex items-start gap-5 h-full">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-2xl">integration_instructions</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Engineering and IT Focus
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      We bridge traditional building services engineering with modern digital technology, enabling seamless workflow automation, online coordination portals, and software solutions.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Point 3: Learning Opportunities */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 shadow-sm flex items-start gap-5 h-full">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-2xl">school</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Learning Opportunities
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Through our courses in MEP engineering design, full-stack IT development, and 3D SOLIDWORKS CAD, we provide accessible pathways for students and professionals to build practical technical skills.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Point 4: Requirement-Focused Approach */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 shadow-sm flex items-start gap-5 h-full">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-2xl">rule</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">
                      Requirement-Focused Approach
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      We emphasize understanding project specifications and learning objectives thoroughly before recommending an engineering solution or structured course pathway.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 10: CALL TO ACTION
            - Heading: Let's Build Something Together
            - Description: "Whether you are exploring engineering services, technology
              solutions, or technical training, connect with our team to discuss your requirements."
            - Primary Button: Explore Our Services -> /services
            - Secondary Button: Explore Our Courses -> /courses
            - Optional Button: Contact Us -> opens enquiry modal / connects to contact
            ========================================================================= */}
        <MotionSection direction="scale-up" className="bg-primary-container text-on-primary-container py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
          {/* Subtle blueprint pattern overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(79, 195, 232, 0.4) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <SectionReveal direction="scale" className="max-w-3xl mx-auto relative z-10 space-y-6">


            {/* Exact Heading */}
            <h2 className="text-3xl sm:text-4xl font-headline-lg font-bold text-white tracking-tight">
              Let&apos;s Build Something Together
            </h2>

            {/* Exact Description */}
            <p className="text-base sm:text-lg text-inverse-primary leading-relaxed max-w-2xl mx-auto">
              Whether you are exploring engineering services, technology solutions, or technical training, connect with our team to discuss your requirements.
            </p>

            {/* Required Action Buttons */}
            <div className="pt-3 flex flex-wrap justify-center items-center gap-4">
              <a
                href="/services"
                className="px-7 py-3.5 bg-white text-primary font-label-lg rounded-xl hover:bg-surface-container transition-all font-bold shadow-md hover:shadow-lg inline-flex items-center gap-2"
              >
                <span>Explore Our Services</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>

              <a
                href="/courses"
                className="px-7 py-3.5 rounded-xl border border-white/30 text-white hover:bg-white/10 transition-colors font-semibold text-sm inline-flex items-center gap-2"
              >
                <span>Explore Our Courses</span>
                <span className="material-symbols-outlined text-sm">school</span>
              </a>

              <button
                type="button"
                onClick={() => handleOpenEnquiry('Discussion with Leadership & Team')}
                className="px-6 py-3.5 rounded-xl bg-brand-blue hover:bg-blue-700 text-white transition-all font-semibold text-sm inline-flex items-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
              >
                <span>Contact Us</span>
                <span className="material-symbols-outlined text-sm">mail</span>
              </button>
            </div>
          </SectionReveal>
        </MotionSection>

        {/* Connected Modules Gateway - connects all pages together seamlessly */}
        <ConnectedModulesSection currentModule="about" />
      </main>

      {/* SECTION 11: FOOTER (Reuses existing shared footer) */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Enquiry Modal with Working Form */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultSubject={enquirySubject}
      />

      {/* Detail Modal */}
      <DetailModal
        isOpen={detailModal.isOpen}
        onClose={() => setDetailModal({ isOpen: false, title: '', category: '' })}
        title={detailModal.title}
        category={detailModal.category}
        onOpenEnquiry={() => {
          const categoryName = detailModal.title
            ? `${detailModal.category || 'Consultancy'} - ${detailModal.title}`
            : 'Engineering Services';
          setDetailModal({ isOpen: false, title: '', category: '' });
          handleOpenEnquiry(categoryName);
        }}
      />
    </PageTransition>
  );
};

export default AboutPage;
