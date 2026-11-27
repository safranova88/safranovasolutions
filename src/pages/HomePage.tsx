import React, { useState } from 'react';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { BackToTop } from '../components/BackToTop';
import { TopBar } from '../components/TopBar';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ServiceHighlights } from '../components/ServiceHighlights';
import { ServicesSection } from '../components/ServicesSection';
import { CoursesSection } from '../components/CoursesSection';
import { ProductsSection } from '../components/ProductsSection';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { PortfolioSection } from '../components/PortfolioSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FinalCta } from '../components/FinalCta';
import { Footer } from '../components/Footer';
import { EnquiryModal } from '../components/EnquiryModal';
import { DetailModal } from '../components/DetailModal';
import { PageTransition, MotionSection } from '../components/motion/MotionWrapper';
import { ConnectedModulesSection } from '../components/ConnectedModulesSection';

export const HomePage: React.FC = () => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryCategory, setEnquiryCategory] = useState('Engineering Services');
  const [detailModal, setDetailModal] = useState<{
    isOpen: boolean;
    title: string;
    category?: string;
  }>({
    isOpen: false,
    title: '',
    category: '',
  });

  const handleOpenEnquiry = (category?: string) => {
    if (category) setEnquiryCategory(category);
    setEnquiryOpen(true);
  };

  const handleOpenDetail = (title: string, category?: string) => {
    setDetailModal({
      isOpen: true,
      title,
      category,
    });
  };

  return (
    <PageTransition className="bg-brand-mainBg text-brand-primaryText font-sans antialiased selection:bg-brand-blue selection:text-white min-h-screen flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Top Information Bar */}
      <TopBar />

      {/* 1. Header and Navigation (Section 3 & 20) */}
      <Header onOpenEnquiry={() => handleOpenEnquiry('Engineering Services')} />

      <main className="flex-grow">
        {/* 2. Hero Section (Section 4 & 20) */}
        <Hero />

        {/* 3. Key Highlights: 3D Flip-Up Entrance */}
        <MotionSection direction="flip-up" className="scroll-mt-16">
          <ServiceHighlights />
        </MotionSection>

        {/* 4. Engineering Services: Smooth Scale & Expand Entrance */}
        <MotionSection direction="scale" className="scroll-mt-16">
          <ServicesSection
            onSelectService={(name) => handleOpenDetail(name, 'Engineering Service')}
          />
        </MotionSection>

        {/* 5. Courses: Lateral Slide from Left */}
        <MotionSection direction="left" className="scroll-mt-16">
          <CoursesSection
            onSelectCourse={(title) => handleOpenDetail(title, 'Training Program')}
            onEnquireCourse={(title) => handleOpenEnquiry(`Technical Training - ${title}`)}
          />
        </MotionSection>

        {/* 6. Products & Product Design: Lateral Slide from Right */}
        <MotionSection direction="right" className="scroll-mt-16">
          <ProductsSection
            onSelectProduct={(name) => handleOpenDetail(name, 'Products & Solutions')}
            onEnquireProduct={(name) => handleOpenEnquiry(`Product Design - ${name}`)}
          />
        </MotionSection>

        {/* 7. About Us: Diagonal Entrance */}
        <MotionSection direction="diagonal-left" className="scroll-mt-16">
          <AboutSection onLearnMore={() => handleOpenDetail('Safranova Solutions Overview', 'About Us')} />
        </MotionSection>

        {/* 8. Why Choose Us: Dynamic Skew-Up Entrance */}
        <MotionSection direction="skew-up" className="scroll-mt-16">
          <WhyChooseUs />
        </MotionSection>

        {/* 9. Project Portfolio: Dramatic Scale-Up Entrance */}
        <MotionSection direction="scale-up" className="scroll-mt-16">
          <PortfolioSection
            onSelectProject={(title) => handleOpenDetail(title, 'Engineering Project Case Study')}
          />
        </MotionSection>

        {/* 10. Testimonials: Glassmorphic Blur-In Focus Transition */}
        <MotionSection direction="blur-in" className="scroll-mt-16">
          <TestimonialsSection />
        </MotionSection>

        {/* Connected Modules Gateway - connects all pages together seamlessly */}
        <ConnectedModulesSection currentModule="home" />

        {/* 11. Final Enquiry Section: 3D Perspective Flip-Right */}
        <MotionSection direction="flip-right" className="scroll-mt-16">
          <FinalCta onOpenEnquiry={(category) => handleOpenEnquiry(category)} />
        </MotionSection>
      </main>

      {/* 12. Footer (Section 15 & 20) */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Interactive Modals (Section 14 & Functionality) */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultSubject={enquiryCategory}
      />

      <DetailModal
        isOpen={detailModal.isOpen}
        title={detailModal.title}
        category={detailModal.category}
        onClose={() => setDetailModal({ isOpen: false, title: '', category: '' })}
        onOpenEnquiry={() => handleOpenEnquiry(detailModal.title)}
      />
    </PageTransition>
  );
};
