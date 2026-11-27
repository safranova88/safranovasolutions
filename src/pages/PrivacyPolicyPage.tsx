import React, { useState } from 'react';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { BackToTop } from '../components/BackToTop';
import { TopBar } from '../components/TopBar';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EnquiryModal } from '../components/EnquiryModal';
import {
  PageTransition,
  SectionReveal,
  MotionSection,
} from '../components/motion/MotionWrapper';

export const PrivacyPolicyPage: React.FC = () => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryCategory, setEnquiryCategory] = useState('General Consultation');

  const handleOpenEnquiry = (category?: string) => {
    if (category) setEnquiryCategory(category);
    setEnquiryOpen(true);
  };

  return (
    <PageTransition className="bg-surface text-on-surface font-body-md antialiased selection:bg-secondary selection:text-white min-h-screen flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Top Information Bar */}
      <TopBar />

      {/* Header */}
      <Header onOpenEnquiry={() => handleOpenEnquiry('Privacy Inquiries')} />

      <main className="flex-grow">
        {/* =========================================================================
            HERO / BANNER SECTION
            ========================================================================= */}
        <MotionSection
          direction="blur-in"
          className="relative bg-brand-navy text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
          {/* Subtle Blueprint Grid Background Accent */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(56, 189, 248, 0.4) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative max-w-5xl mx-auto w-full z-10">
            <SectionReveal direction="up" delay={0.1}>
              {/* Breadcrumb Navigation */}
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium mb-4">
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
                <span className="material-symbols-outlined text-[13px] text-slate-400">chevron_right</span>
                <span className="text-cyan-400 font-semibold">Privacy Policy</span>
              </div>

              {/* Tag Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 text-cyan-400 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Legal &amp; Data Protection
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
                Privacy Policy
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                How Safranova Solutions collects, uses, protects, and handles commercial engineering data, client files, and student enrollment information.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-3 border-t border-slate-700/60 mt-6">
                <span>Effective Date: October 2026</span>
                <span>•</span>
                <span>ISO &amp; Industry Standards Aligned</span>
                <span>•</span>
                <span>Applicable to Engineering Services &amp; Technical Academy</span>
              </div>
            </SectionReveal>
          </div>
        </MotionSection>

        {/* =========================================================================
            CONTENT SECTION
            ========================================================================= */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-brand-mainBg">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-10 lg:p-12 space-y-10">

            {/* Introduction */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  01
                </span>
                Introduction &amp; Scope
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Welcome to <strong>Safranova Solutions</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), located at Firthouse Complex, 35, B/2, Ambai Rd, Hameempuram, Melapalayam, Tirunelveli, Tamil Nadu 627005, India.
              </p>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                We are committed to maintaining the highest degree of confidentiality, security, and integrity regarding all personal data and technical engineering documentation entrusted to us. This Privacy Policy outlines our procedures concerning the collection, storage, use, and protection of information across our multi-disciplinary engineering design services (BIM, MEP, CAD drafting, IT solutions) and our training academy programs (Revit MEP, HVAC, Electrical, AutoCAD, and Full-Stack development internships).
              </p>
            </div>

            {/* Information We Collect */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  02
                </span>
                Information We Collect
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Depending on your interaction with Safranova Solutions as a corporate client, contractor, student, or website visitor, we may collect the following categories of information:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h3 className="font-bold text-sm text-brand-primaryText flex items-center gap-2">
                    <span className="material-symbols-outlined text-base text-brand-blue">domain</span>
                    Engineering Clients &amp; Contractors
                  </h3>
                  <ul className="text-xs text-brand-secondaryText space-y-1.5 list-disc list-inside">
                    <li>Contact person name, official email, phone number, and designation.</li>
                    <li>Company or firm name, billing address, and GST/tax registration details.</li>
                    <li>Project architectural drawings, structural CAD files, Revit models, and equipment specifications.</li>
                    <li>Tender documents, project schedules, and quotation inquiry parameters.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h3 className="font-bold text-sm text-brand-primaryText flex items-center gap-2">
                    <span className="material-symbols-outlined text-base text-brand-blue">school</span>
                    Academy Students &amp; Interns
                  </h3>
                  <ul className="text-xs text-brand-secondaryText space-y-1.5 list-disc list-inside">
                    <li>Full candidate name, email address, phone number, and residential city.</li>
                    <li>Educational background, engineering discipline, and college/university details.</li>
                    <li>Course or internship enrollment preferences and software learning goals.</li>
                    <li>Course attendance, practical capstone assignments, and performance evaluations.</li>
                  </ul>
                </div>
              </div>

              <p className="text-xs text-slate-500 italic pt-1">
                Note: We do not store sensitive credit card or net-banking financial passwords on our servers. All financial transactions are processed through authorized commercial banking channels.
              </p>
            </div>

            {/* How We Use Your Information */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  03
                </span>
                How We Use Collected Information
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                We utilize collected information solely for professional engineering execution, educational training, and customer service purposes:
              </p>

              <div className="space-y-2.5 text-sm sm:text-base text-brand-secondaryText">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Engineering Execution:</strong> Developing LOD 200–500 BIM models, resolving Navisworks interdisciplinary clashes, performing HVAC heat-load calculations, and producing fabrication shop drawings.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Course Administration:</strong> Organizing practical lab sessions, providing software instructional materials, reviewing project submissions, and issuing verified certificates of completion.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Quotation &amp; Proposals:</strong> Responding to client quotation requests, formulating project execution timelines, and providing detailed cost estimations.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Direct Communications:</strong> Facilitating communication via phone, email, and WhatsApp regarding project updates, batch schedules, or consultation inquiries.</span>
                </div>
              </div>
            </div>

            {/* Engineering Confidentiality & IP */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  04
                </span>
                Confidentiality of Client Engineering Data
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                We recognize that architectural drawings, BIM federated models, structural details, and MEP system designs constitute highly proprietary commercial assets.
              </p>
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
                <p className="font-semibold text-brand-navy">
                  Our Engineering Confidentiality Commitment:
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Client models and design schematics are accessed strictly on a need-to-know basis by assigned project engineers.</li>
                  <li>We never sell, rent, lease, or share client project models or drawings with third-party competitors.</li>
                  <li>We are ready to execute formal bilateral Non-Disclosure Agreements (NDAs) prior to receiving confidential drawings or tender schematics.</li>
                  <li>Upon project completion and contractual sign-off, client source models are archived securely or purged as mutually agreed.</li>
                </ul>
              </div>
            </div>

            {/* Student & Intern Data Protection */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  05
                </span>
                Student &amp; Intern Privacy
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                All coursework, individual project models, and resumes submitted by trainees during academy programs or internships remain the intellectual property of the student. We do not distribute student contact numbers to commercial marketing vendors. Student credentials and certificate serial numbers are verified only upon direct request from authorized recruiting employers or academic verification agencies.
              </p>
            </div>

            {/* Third-Party Integrations */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  06
                </span>
                Third-Party Channels &amp; Links
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Our website provides links and integrations for user convenience:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-brand-secondaryText">
                <li><strong>WhatsApp Chat:</strong> We provide a direct chat link to our office hotline (+91 63858 14018) via Meta WhatsApp services. Interacting with WhatsApp is governed by WhatsApp&rsquo;s respective privacy terms.</li>
                <li><strong>Google Maps:</strong> Used to display turn-by-turn driving directions to our Melapalayam, Tirunelveli headquarters.</li>
                <li><strong>Social Media:</strong> Links to our verified Facebook and Instagram channels.</li>
              </ul>
            </div>

            {/* Data Security & Retention */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  07
                </span>
                Data Security &amp; Retention
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                We implement robust technical and operational safeguards, including secure sockets layer (HTTPS / SSL) encryption, firewall-protected workstations, and regular malware auditing. We retain inquiry and commercial information only as long as necessary to fulfill project requirements, meet statutory accounting regulations, or maintain academic certification verification records.
              </p>
            </div>

            {/* Your Rights & Contact Information */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  08
                </span>
                Your Rights &amp; How to Contact Us
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                You have the right to request access to the personal data we hold about you, request corrections to inaccurate records, or ask for the removal of your contact information from our active mailing lists.
              </p>

              <div className="mt-4 p-5 rounded-xl bg-slate-900 text-white space-y-3">
                <h3 className="font-bold text-base text-cyan-400">
                  Safranova Solutions · Privacy &amp; Data Inquiries
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  <strong>Office Address:</strong> Firthouse Complex, 35, B/2, Ambai Rd, Hameempuram, Melapalayam, Tirunelveli, Tamil Nadu 627005, India
                </p>
                <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-300">
                  <div>
                    <strong>Phone / WhatsApp:</strong>{' '}
                    <a href="tel:+916385814018" className="text-cyan-400 hover:underline">
                      +91 63858 14018
                    </a>
                  </div>
                  <div>
                    <strong>Official Email:</strong>{' '}
                    <a href="mailto:admin@safranovasolutions.com" className="text-cyan-400 hover:underline">
                      admin@safranovasolutions.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to top helper */}
      <BackToTop />

      {/* Quick Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultSubject={enquiryCategory}
      />
    </PageTransition>
  );
};

export default PrivacyPolicyPage;
