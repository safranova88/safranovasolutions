import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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
  MotionSection,
} from '../components/motion/MotionWrapper';
import { ConnectedModulesSection } from '../components/ConnectedModulesSection';

export const ServicesPage: React.FC = () => {
  const location = useLocation();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryCategory, setEnquiryCategory] = useState('Engineering Services');
  const [detailModal, setDetailModal] = useState<{
    isOpen: boolean;
    title: string;
    category?: string;
    description?: string;
  }>({
    isOpen: false,
    title: '',
    category: '',
    description: '',
  });

  // Handle direct navigation or hash changes once ServicesPage is mounted
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace(/^#/, '');
      const scrollToElement = () => {
        const el = document.getElementById(targetId);
        if (el) {
          const headerOffset = 95;
          const rect = el.getBoundingClientRect();
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          window.scrollTo({
            top: rect.top + scrollTop - headerOffset,
            behavior: 'smooth',
          });
          return true;
        }
        return false;
      };

      if (!scrollToElement()) {
        const timer = setTimeout(scrollToElement, 60);
        return () => clearTimeout(timer);
      }
    }
  }, [location.hash]);

  const handleScrollToSection = (targetId: string) => {
    window.history.pushState(null, '', `#${targetId}`);
    const el = document.getElementById(targetId);
    if (el) {
      const headerOffset = 95;
      const rect = el.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      window.scrollTo({
        top: rect.top + scrollTop - headerOffset,
        behavior: 'smooth',
      });
    }
  };

  const handleOpenEnquiry = (category?: string) => {
    if (category) setEnquiryCategory(category);
    setEnquiryOpen(true);
  };

  const handleOpenDetail = (title: string, category: string, description: string) => {
    setDetailModal({
      isOpen: true,
      title,
      category,
      description,
    });
  };

  return (
    <PageTransition className="bg-surface text-on-surface font-body-md antialiased selection:bg-secondary selection:text-white min-h-screen flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Top Information Bar */}
      <TopBar />

      {/* Shared Header (Active state on Services, direct link without dropdown) */}
      <Header
        activePage="services"
        onOpenEnquiry={() => handleOpenEnquiry('Services Overview')}
      />

      <main className="flex-grow">
        {/* =========================================================================
            SECTION 1: HERO
            - Heading: Our Engineering & IT Services (Services in vibrant cyan)
            - Description: Explore our range of engineering, design, and technology
              services developed to support different project requirements.
            - High-resolution engineering & BIM/MEP construction showcase background
            - Enquire Now & View Services Breakdown action buttons
            - Direct discipline quick anchors
            ========================================================================= */}
        <MotionSection
          direction="blur-in"
          className="relative services-hero-bg text-on-primary-container py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[520px] flex items-center"
        >
          {/* Subtle Blueprint Grid Accent Overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(56, 189, 248, 0.4) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          <div className="relative max-w-7xl mx-auto w-full z-10">
            <SectionReveal direction="up" delay={0.1} className="max-w-3xl">
              {/* Integrated Breadcrumb Navigation matching reference */}
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium mb-6">
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
                <span className="material-symbols-outlined text-[13px] text-slate-400">chevron_right</span>
                <span className="text-slate-100 font-semibold">Services</span>
              </div>

              {/* Category Pill Tag matching reference */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/70 text-cyan-400 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider mb-5 backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>MULTIDISCIPLINARY SOLUTIONS</span>
              </div>

              {/* Exact Heading with Cyan Accent matching reference */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-headline-lg font-bold text-white tracking-tight leading-[1.12] mb-5">
                Our Engineering &amp; IT <br />
                <span className="text-cyan-400">Services</span>
              </h1>

              {/* Exact Description matching reference */}
              <p className="text-sm sm:text-base md:text-lg text-slate-200 font-normal mb-8 leading-relaxed max-w-2xl">
                Explore our range of engineering, design, and technology services developed to support different project requirements.
              </p>

              {/* Action Buttons: Enquire Now & View Services Breakdown */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleOpenEnquiry('Enquiry - Our Engineering & IT Services')}
                  className="px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-900 rounded-xl transition-all cursor-pointer font-bold text-sm shadow-lg hover:shadow-xl inline-flex items-center gap-2"
                >
                  <span>Enquire Now</span>
                  <span className="material-symbols-outlined text-base">chat_bubble_outline</span>
                </button>
                <a
                  href="#bim-services"
                  className="px-6 py-3.5 bg-slate-900/60 hover:bg-slate-900/80 border border-white/20 text-white rounded-xl transition-all font-semibold text-sm backdrop-blur-sm inline-flex items-center gap-2"
                >
                  <span>View Services Breakdown</span>
                  <span className="material-symbols-outlined text-base">arrow_circle_down</span>
                </a>
              </div>

              {/* Quick Discipline Anchors matching reference */}
              <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap gap-2.5 text-xs text-slate-300">
                <a href="#bim-services" className="px-3.5 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 backdrop-blur-sm transition-all hover:text-white">
                  # BIM Services
                </a>
                <a href="#mep-services" className="px-3.5 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 backdrop-blur-sm transition-all hover:text-white">
                  # MEP Services
                </a>
                <a href="#solidworks-services" className="px-3.5 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 backdrop-blur-sm transition-all hover:text-white">
                  # SOLIDWORKS
                </a>
                <a href="#it-services" className="px-3.5 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 backdrop-blur-sm transition-all hover:text-white">
                  # IT Services
                </a>
              </div>
            </SectionReveal>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 2: BIM SERVICES
            Include:
            - BIM Modeling
            - BIM Coordination
            - Clash Detection
            - Shop Drawings
            - As-Built Modeling
            Distinct icons, suitable images, unique concise descriptions.
            ========================================================================= */}
        <MotionSection id="bim-services" direction="scale" className="service-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24 relative">
          {/* Alias anchor for backwards compatibility */}
          <span id="bim" className="absolute -top-24 pointer-events-none" />
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
                DISCIPLINE 01
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight mt-3">
                BIM Services
              </h2>
              <p className="text-body-md sm:text-body-lg text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
                High-precision 3D digital modeling and multi-trade virtual coordination providing total project visibility before on-site fabrication.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenEnquiry('BIM Services Consultation')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all w-fit cursor-pointer shadow-sm hover:shadow-md"
            >
              <span>Enquire for BIM</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {/* Visually Distinct Two-Part Layout: Left Hero Card + Right 5 Specialized BIM Cards (Matches CAD Services Reference) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Visual BIM Model & ISO Standards Overview */}
            <SectionReveal direction="diagonal-left" className="lg:col-span-5 h-full">
              <HoverCard yLift={-5} className="rounded-2xl overflow-hidden border border-outline-variant shadow-sm bg-white flex flex-col justify-between group h-full">
                <div className="relative h-64 sm:h-72 overflow-hidden bg-gray-100">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuABgwnez22u-qPJpcYPSRks1kA9nYlm1g1IY8FnJqSI1hYp5VGMhSAmN8BAxiArsO9iucDdVCHYDfs3M1r4lyeSZPKYEIU86gWuRoespOLENqrYjc3YfS8jrsQjZ6V9ntDg13rE5Oq8I7SymTDnqQoYwie1N9-W5UHyUANTxUxVaf3BXeyjDZVgrrHYHuV1rKLKV-lJuKnejfEvLVdzBk_1soD9FVYE_Lmfctb-GIY03lx1xjH-MxbmAQ"
                    alt="Multi-disciplinary 3D BIM model coordination view"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-brand-navy/90 text-brand-cyan text-xs font-semibold px-3 py-1 rounded-full">
                    LOD 200 — LOD 500 WORKFLOWS
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg">ISO 19650 &amp; AIA BIM Standards</h3>
                    <p className="text-xs text-slate-200">Intelligent Federated Models &amp; Construction Sequencing</p>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    We author parametric Revit models that incorporate structural geometry, mechanical plant rooms, and architectural constraints into an integrated environment that streamlines contractor handovers.
                  </p>

                  <div className="space-y-2 text-xs text-on-surface font-medium">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                      <span>100% Geometry &amp; Multi-Discipline Clash Verification</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                      <span>Parametric Custom Families &amp; Standardized Metadata</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                      <span>Rapid As-Built Model Reconciliation Turnarounds</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry('BIM Standards Assessment')}
                    className="w-full py-3 px-4 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request BIM Standards Assessment</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </HoverCard>
            </SectionReveal>

            {/* Right Column: 5 Distinct BIM Service Cards */}
            <StaggerContainer className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. BIM Modeling */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        view_in_ar
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      BIM Modeling
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Development of parametric 3D building information models spanning architectural, structural, and building service disciplines from LOD 200 concept to LOD 500 facilities management level.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>LOD 200–500 Geometry</span>
                    <span className="material-symbols-outlined text-sm">view_in_ar</span>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* 2. BIM Coordination */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        hub
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      BIM Coordination
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Harmonization of multi-trade spatial models into unified federated files, aligning HVAC ducting, plumbing risers, cable trays, and structural beams to confirm physical clearance.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>Federated Model Integration</span>
                    <span className="material-symbols-outlined text-sm">hub</span>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* 3. Clash Detection */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        rule
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      Clash Detection
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Automated geometric interference identification in Navisworks, generating organized clash resolution matrices and issue tracking reports to eliminate rework before site mobilization.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>Navisworks Clash Matrix</span>
                    <span className="material-symbols-outlined text-sm">rule</span>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* 4. Shop Drawings */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        precision_manufacturing
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      Shop Drawings
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Direct extraction of dimensioned installation sheets, fabrication spool layouts, structural sleeve penetrations, and prefabrication assemblies extracted from clash-resolved models.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>LOD 400 Field Spools</span>
                    <span className="material-symbols-outlined text-sm">precision_manufacturing</span>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* 5. As-Built Modeling */}
              <StaggerItem className="h-full sm:col-span-2">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        verified
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      As-Built Modeling
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Post-construction model reconciliation incorporating on-site redlines, laser scan point cloud surveys, and equipment schedules to deliver an accurate digital twin for facility maintenance.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>Asset Record Documentation</span>
                    <span className="material-symbols-outlined text-sm">verified</span>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>

        </MotionSection>

        {/* =========================================================================
            SECTION 3: MEP SERVICES
            Organized into three categories:
            - MECHANICAL: HVAC, Fire Fighting
            - ELECTRICAL: LV, ELV
            - PLUMBING: Water Supply, Drainage
            Relevant MEP imagery different from Home and About Us.
            ========================================================================= */}
        <MotionSection id="mep-services" direction="flip-up" className="service-section bg-surface-container-low py-20 px-4 sm:px-6 lg:px-8 border-y border-outline-variant/40 scroll-mt-24 relative">
          {/* Alias anchor for backwards compatibility */}
          <span id="mep" className="absolute -top-24 pointer-events-none" />
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <SectionReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
                  DISCIPLINE 02
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight mt-3">
                  MEP Engineering Services
                </h2>
                <p className="text-body-md sm:text-body-lg text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
                  Engineered building services covering mechanical thermal systems, electrical power networks, and public health sanitary hydraulics compliant with international codes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenEnquiry('MEP Engineering Consultation')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all w-fit shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Enquire for MEP</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </SectionReveal>

            {/* 3 Categories Layout */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Category 1: MECHANICAL */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative h-56 overflow-hidden bg-gray-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGfgSI4dArzWQlc_kAoleWqNm-A1fwxSHN-4PEtIttr2AamTbj1X1BO_0g_vcDf8ud0_hJOjZK92KiKoUpjxhOumMRdTzfBy7iXvXvNuxRFGn8uhip2gycuDJ0aaAjGfcwydfjxFi21lS3bmCMs3i-9Udcej-L48qVdDviMW0pRc2vnOa1zW8VUAByt4RYnMgLNzek32ZHSldhAhTjR-dXpwBEbp-fWtCKt-7Bn4LABjgMtqWu-WaFYw"
                        alt="Mechanical piping, chiller loops, and HVAC air handling units"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                        CATEGORY 01
                      </span>
                      <h3 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                        Mechanical Systems
                      </h3>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Comprehensive climate regulation and life-safety fire defense designs adhering to ASHRAE 62.1, 90.1, and NFPA criteria.
                      </p>

                      <div className="space-y-3 pt-2 border-t border-outline-variant/40">
                        {/* Sub-item: HVAC */}
                        <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                          <div className="flex items-center gap-2 text-xs font-bold text-on-surface mb-1">
                            <span className="material-symbols-outlined text-secondary text-base">ac_unit</span>
                            <span>HVAC</span>
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            Heating and cooling load  AC ,Ventilation calculations, chilled water piping schematics, air distribution duct sizing, VRF/VRV layouts, and cleanroom air handling design.
                          </p>
                        </div>

                        {/* Sub-item: Fire Fighting */}
                        <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                          <div className="flex items-center gap-2 text-xs font-bold text-on-surface mb-1">
                            <span className="material-symbols-outlined text-secondary text-base">local_fire_department</span>
                            <span>Fire Fighting</span>
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            Hydraulic calculations, automated wet/dry sprinkler piping, fire hose reels, external yard hydrants, and clean agent gaseous fire suppression networks.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Mechanical Services (HVAC & Fire Fighting)')}
                      className="w-full py-2.5 px-4 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md"
                    >
                      <span>Enquire for Mechanical</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Category 2: ELECTRICAL */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative h-56 overflow-hidden bg-gray-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-w9hCVxYzUInnDT6GIEzkmzaE3hmU9kc1-d3vpKgaLjFaUCxljzr2f_m2ugW9lCDcApoHOI60oWj5oUxK8R3pzCUY6-h_Hs7gY9uy30hEliyBRHl9wKHngDsQaL1m3jchBH-7eGSIYMbGHdqTqijed0vcw5xu01Wb24HO7oFqlcs6Flr9zuMYquibshQBt-DE-dOIejAPnKhabOgUiqPh3vglsIoweUdTfcihztbxoJGlZtFxv3z7tw"
                        alt="Electrical distribution panel boards and automation containment"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                        CATEGORY 02
                      </span>
                      <h3 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                        Electrical Systems
                      </h3>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Safe power distribution, backup energy generation, and integrated building automation systems engineered to IEC standards.
                      </p>

                      <div className="space-y-3 pt-2 border-t border-outline-variant/40">
                        {/* Sub-item: LV */}
                        <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                          <div className="flex items-center gap-2 text-xs font-bold text-on-surface mb-1">
                            <span className="material-symbols-outlined text-secondary text-base">bolt</span>
                            <span>LV (Low Voltage)</span>
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            Substation transformer sizing, diesel generator capacity calculations, lighting , power, cable tray containment routes, , main distribution boards (MDB/SMDB) and illumination layouts.
                          </p>
                        </div>

                        {/* Sub-item: ELV */}
                        <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                          <div className="flex items-center gap-2 text-xs font-bold text-on-surface mb-1">
                            <span className="material-symbols-outlined text-secondary text-base">settings_ethernet</span>
                            <span>ELV (Extra Low Voltage)</span>
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            Addressable and Non-Addressable fire alarm circuit, data and telecom, IP surveillance CCTV topologies, biometric access control systems, public address setups, and Building Management Systems (BMS).
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Electrical Services (LV & ELV)')}
                      className="w-full py-2.5 px-4 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md"
                    >
                      <span>Enquire for Electrical</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Category 3: PLUMBING */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative h-56 overflow-hidden bg-gray-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7Q0ch3IS4Qnbo_N0fYVAAaOCVyTIhL-X5EgCVMrNnQI1QdrVc2aTHaTkWZ--5KszASKyY-gbwPBCc7OBNOnzykv8Chcc-BSMVFgCd9c9BEo-LnG3ZZxvasy-fQLPXAGOz1Ur96ZXxry2dx5CGilyAtVOI814F3ed5hsDhFl134mCk6vGFBCRRE1j-FG0yAGPOiNgObo2zvnYtTpypYKqxyitgj89X7tlgH2IjN4OC-EGtuXE28QZ37g"
                        alt="Public health plumbing piping and water booster pumps"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                        CATEGORY 03
                      </span>
                      <h3 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                        Plumbing &amp; Public Health
                      </h3>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Water treatment, hygienic domestic water transmission, and reliable sanitary wastewater disposal conforming to IPC and municipal codes.
                      </p>

                      <div className="space-y-3 pt-2 border-t border-outline-variant/40">
                        {/* Sub-item: Water Supply */}
                        <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                          <div className="flex items-center gap-2 text-xs font-bold text-on-surface mb-1">
                            <span className="material-symbols-outlined text-secondary text-base">water_drop</span>
                            <span>Water Supply</span>
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            Water requirement of fixture Hydro-pneumatic booster pump stations, storage reservoir (UG-Sump and OHT) capacity calculations, hot/cold potable water riser networks, and solar thermal integration.
                          </p>
                        </div>

                        {/* Sub-item: Drainage */}
                        <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                          <div className="flex items-center gap-2 text-xs font-bold text-on-surface mb-1">
                            <span className="material-symbols-outlined text-secondary text-base">opacity</span>
                            <span>Drainage</span>
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            Gravity soil, waste, and vent stack isometrics, rainwater collection and harvesting schemes, grease interceptors, and sewage treatment plant (STP) connections.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Plumbing Services (Water Supply & Drainage)')}
                      className="w-full py-2.5 px-4 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md"
                    >
                      <span>Enquire for Plumbing</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 4: SOLIDWORKS SOLUTIONS & SERVICES
            Include:
            - 3D Modeling & Product Design
            - Drafting
            - Analysis
            Visually distinct layout with mechanical CAD-related icons and imagery.
            ========================================================================= */}
        <MotionSection id="solidworks-services" direction="skew-up" className="service-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24 relative">
          {/* Alias anchors for backwards compatibility */}
          <span id="solidworks" className="absolute -top-24 pointer-events-none" />
          <span id="cad-services" className="absolute -top-24 pointer-events-none" />
          <span id="cad" className="absolute -top-24 pointer-events-none" />
          <SectionReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
                DISCIPLINE 03
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight mt-3">
                SOLIDWORKS Services
              </h2>
              <p className="text-body-md sm:text-body-lg text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
                Precision mechanical engineering, parametric 3D product modeling, ASME Y14.5 manufacturing drafting, and comprehensive finite element analysis (FEA) simulation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenEnquiry('SOLIDWORKS Engineering Consultation')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all w-fit cursor-pointer shadow-sm hover:shadow-md"
            >
              <span>Enquire for SOLIDWORKS</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </SectionReveal>

          {/* Visually Distinct Two-Part Layout: Left Hero Card + Right 3 Specialized SOLIDWORKS Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Visual SOLIDWORKS Mechanical Engineering Overview */}
            <SectionReveal direction="left" className="lg:col-span-5 h-full">
              <HoverCard yLift={-5} className="rounded-2xl overflow-hidden border border-outline-variant shadow-sm bg-white flex flex-col justify-between group h-full">
                <div className="relative h-64 sm:h-72 overflow-hidden bg-gray-100">
                  <img
                    src="/images/solidworks_showcase.jpg"
                    alt="SOLIDWORKS 3D mechanical modeling, assembly validation and FEA engineering simulation"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-brand-navy/90 text-brand-cyan text-xs font-semibold px-3 py-1 rounded-full">
                    CERTIFIED SOLIDWORKS WORKFLOWS
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg">Dassault Systèmes SOLIDWORKS</h3>
                    <p className="text-xs text-slate-200">Parametric Modeling, DFM Validation &amp; FEA Simulation</p>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    We deliver end-to-end mechanical engineering solutions in SOLIDWORKS, transforming conceptual industrial designs into robust parametric 3D models, stress-validated assemblies, and production-ready drawings.
                  </p>

                  <div className="space-y-2 text-xs text-on-surface font-medium">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                      <span>100% Parametric Feature Trees &amp; Dynamic Assemblies</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                      <span>FEA Stress, Thermal &amp; Kinematic Motion Validation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                      <span>ASME Y14.5 GD&amp;T &amp; Design for Manufacturing (DFM)</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry('SOLIDWORKS Engineering Assessment')}
                    className="w-full py-3 px-4 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request SOLIDWORKS Assessment</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </HoverCard>
            </SectionReveal>

            {/* Right Column: 3 Distinct SOLIDWORKS Cards (3D Modeling & Product Design, Drafting, Analysis) */}
            <StaggerContainer className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. 3D Modeling & Product Design (Spans 2 columns on sm+ for prominent hero display) */}
              <StaggerItem className="h-full sm:col-span-2">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        view_in_ar
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      3D Modeling &amp; Product Design
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Advanced parametric 3D parts and complex mechanical assembly authoring in SOLIDWORKS. We specialize in organic surfacing, precision sheet metal design, weldments, plastic injection mold tooling, and Design for Manufacturability (DFM/DFA) to transition concepts into functional, manufacture-ready physical products.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>Parametric Assemblies &amp; DFM Prototyping</span>
                    <span className="material-symbols-outlined text-sm">view_in_ar</span>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* 2. Drafting */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        edit_document
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      Drafting
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Production-grade 2D manufacturing drawings generated directly from 3D SOLIDWORKS models. Complete with ASME Y14.5 / ISO Geometric Dimensioning &amp; Tolerancing (GD&amp;T), automated bills of materials (BOM), exploded views, and sheet metal flat patterns.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>ASME Y14.5 GD&amp;T &amp; Fabrication Sheets</span>
                    <span className="material-symbols-outlined text-sm">draw</span>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* 3. Analysis */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-5} className="p-6 rounded-2xl bg-white border border-outline-variant shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        analytics
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-on-surface mb-2">
                      Analysis
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Comprehensive SOLIDWORKS Simulation and FEA stress analysis verifying structural integrity, load-bearing capacities, dynamic kinematic motion, thermal heat dissipation, and fluid flow (CFD) to validate designs before manufacturing physical prototypes.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/40 text-[11px] font-semibold text-secondary flex items-center justify-between">
                    <span>FEA Stress &amp; Thermal Simulation</span>
                    <span className="material-symbols-outlined text-sm">analytics</span>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 5: IT SERVICES
            Include:
            - Website Development
            - Mobile App Development
            Suitable technology-related icons or images.
            Do not reuse the same image used in BIM, MEP, or CAD sections.
            ========================================================================= */}
        <MotionSection id="it-services" direction="diagonal-right" className="service-section bg-surface-container-low py-20 px-4 sm:px-6 lg:px-8 border-y border-outline-variant/40 scroll-mt-24 relative">
          {/* Alias anchor for backwards compatibility */}
          <span id="it" className="absolute -top-24 pointer-events-none" />
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <SectionReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/50">
                  DISCIPLINE 04
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-on-surface tracking-tight mt-3">
                  IT &amp; Digital Solutions
                </h2>
                <p className="text-body-md sm:text-body-lg text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
                  Modern web engineering, custom mobile applications, and software tools built to modernize corporate communication and digital operational workflows.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenEnquiry('IT & Software Solutions Consultation')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all w-fit shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Enquire for IT</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </SectionReveal>

            {/* 2 Large Distinct Cards for Website & Mobile App Development */}
            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* CARD 1: Website Development */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative h-60 overflow-hidden bg-gray-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRJYXolH_yGX_u24UANd12--4PTKGK751odz9B69mdXqFUe_av4K6V6aQvWKfQ2L1NoAty6sIPVp8ikWVNFwN7qE9MDOVmSs1mYsqvxrlG8Ybgwx1HFfe9u282uNbpt_C9nwcHPWCRQ-WEtJw9jHM_xxFqvL9unu39qOGaYnlKEA3lu7LLyKEI_lWX1CWiatas2_AWCqMvVcvFv9A5aAL48EpeHnlcg3qIgGvA1Hr7AjprzddtfQ3jRA"
                        alt="Software developer programming high-performance web applications and responsive interfaces"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 text-brand-cyan text-xs font-semibold px-2.5 py-1 rounded">
                        WEB PLATFORMS
                      </span>
                      <h3 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                        Website Development
                      </h3>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Custom, high-performance web applications, responsive corporate platforms, and client portals built using modern frontend frameworks and clean, secure backend architectures.
                      </p>

                      <div className="space-y-2 pt-2 border-t border-outline-variant/40">
                        <div className="text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
                          Core Capabilities:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface">
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">laptop_chromebook</span>
                            <span>Responsive Web Applications</span>
                          </div>
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">speed</span>
                            <span>SEO &amp; Core Web Vitals Optimization</span>
                          </div>
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">security</span>
                            <span>Secure Portal &amp; Role-Based Access</span>
                          </div>
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">cloud</span>
                            <span>Cloud Deployment &amp; RESTful APIs</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Website Development Inquiry')}
                      className="w-full py-3 px-4 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
                    >
                      <span>Enquire for Website Development</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* CARD 2: Mobile App Development */}
              <StaggerItem className="h-full">
                <HoverCard yLift={-6} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between group h-full">
                  <div>
                    <div className="relative h-60 overflow-hidden bg-gray-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSYkHxoETkLZoWcOzKIZwpmNSKGlo_rWi3D2J2CiF3k-tNFqj2RPcIBnuM8TAFP4KWqLxWxLDzjDPC0CyXJFr8D-ADs3KcV2z9ASP4LSjN0G2_XOvGeQdDnrQVWrZFlGcGNfKYlcX1NnSCIL-JCYVFZCg20GX7uvPB2j828PfHOI-guo50Gm8ZDndVtKujAJGhMA7PUsDsrpYK50x7ThQ8dtV-S6cAZDWT-d4kPt7kF94F5hJ2Alv8-w"
                        alt="Mobile UI/UX engineering, cross-platform tablet and smartphone app development"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 text-brand-cyan text-xs font-semibold px-2.5 py-1 rounded">
                        MOBILE SOLUTIONS
                      </span>
                      <h3 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white tracking-tight">
                        Mobile App Development
                      </h3>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Cross-platform iOS and Android mobile software designed for streamlined mobile utility, field data tracking, jobsite reporting, and business workflow optimization.
                      </p>

                      <div className="space-y-2 pt-2 border-t border-outline-variant/40">
                        <div className="text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
                          Core Capabilities:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface">
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">smartphone</span>
                            <span>Native &amp; Cross-Platform (iOS &amp; Android)</span>
                          </div>
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">sync</span>
                            <span>Offline Storage &amp; Cloud Database Sync</span>
                          </div>
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">touch_app</span>
                            <span>Intuitive Touch Interface &amp; Clean UX</span>
                          </div>
                          <div className="p-2 rounded-lg bg-surface-container-low flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-sm">notifications_active</span>
                            <span>Push Notifications &amp; Event Logging</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Mobile App Development Inquiry')}
                      className="w-full py-3 px-4 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
                    >
                      <span>Enquire for Mobile App</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 6: CALL TO ACTION
            - Heading: Let's Discuss Your Project Requirements
            - Description: Contact our team to discuss your engineering, design,
              or technology requirements.
            - Button: Contact Us
            Consistent with branding with a distinct, clean two-column card layout.
            ========================================================================= */}
        <MotionSection direction="flip-right" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="contact">
          <SectionReveal direction="scale-up" className="relative rounded-3xl overflow-hidden bg-primary-container text-on-primary-container p-8 sm:p-12 lg:p-16 border border-white/10 shadow-xl">
            {/* Ambient Background Accents */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Heading & Description */}
              <div className="lg:col-span-7 space-y-4 text-left">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-brand-cyan text-xs font-semibold uppercase tracking-wider inline-block border border-white/10">
                  PROJECT CONSULTATION
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-headline-lg font-bold text-white tracking-tight leading-tight">
                  Let&apos;s Discuss Your Project Requirements
                </h2>
                <p className="text-base sm:text-lg text-inverse-primary font-body-lg leading-relaxed max-w-xl">
                  Contact our team to discuss your engineering, design, or technology requirements.
                </p>

                {/* Direct Contact Indicators */}
                <div className="pt-4 flex flex-wrap gap-6 text-xs text-slate-300">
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

              {/* Right Column: Prominent Contact Us Button */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handleOpenEnquiry('General Consultation - Project Discussion')}
                  className="w-full sm:w-auto lg:w-full py-4 px-8 bg-white text-primary font-label-lg rounded-xl hover:bg-surface-container font-bold shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 group text-base"
                >
                  <span>Contact Us</span>
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </button>
                <p className="text-xs text-inverse-primary/80 text-left lg:text-right">
                  Fast response within 24 business hours from a senior engineering lead.
                </p>
              </div>
            </div>
          </SectionReveal>
        </MotionSection>

        {/* Connected Modules Gateway - connects all pages together seamlessly */}
        <ConnectedModulesSection currentModule="services" />
      </main>

      {/* Shared Footer (Reused existing component) */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Interactive Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultSubject={enquiryCategory}
      />

      {/* Interactive Detail Modal */}
      <DetailModal
        isOpen={detailModal.isOpen}
        onClose={() => setDetailModal({ isOpen: false, title: '', category: '', description: '' })}
        title={detailModal.title}
        category={detailModal.category}
        description={detailModal.description}
        onOpenEnquiry={() => {
          const cat = detailModal.title
            ? `${detailModal.category || 'Consultation'} - ${detailModal.title}`
            : 'Engineering Services';
          setDetailModal({ isOpen: false, title: '', category: '', description: '' });
          handleOpenEnquiry(cat);
        }}
      />
    </PageTransition>
  );
};

export default ServicesPage;
