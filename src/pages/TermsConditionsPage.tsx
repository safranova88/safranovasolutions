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

export const TermsConditionsPage: React.FC = () => {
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
      <Header onOpenEnquiry={() => handleOpenEnquiry('Terms Inquiries')} />

      <main className="flex-grow">
        {/* =========================================================================
            HERO / BANNER SECTION
            ========================================================================= */}
        <MotionSection
          direction="blur-in"
          className="relative bg-brand-navy text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
          {/* Blueprint Grid Accent */}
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
                <span className="text-cyan-400 font-semibold">Terms &amp; Conditions</span>
              </div>

              {/* Tag Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 text-cyan-400 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Service Agreement &amp; Academy Policies
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
                Terms &amp; Conditions
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                Standard terms of service governing professional engineering consultation, BIM coordination, MEP drafting, technical academy enrollment, and software development solutions.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-3 border-t border-slate-700/60 mt-6">
                <span>Last Updated: October 2026</span>
                <span>•</span>
                <span>Governed by Indian Law</span>
                <span>•</span>
                <span>Safranova Solutions</span>
              </div>
            </SectionReveal>
          </div>
        </MotionSection>

        {/* =========================================================================
            CONTENT SECTION
            ========================================================================= */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-brand-mainBg">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-10 lg:p-12 space-y-10">

            {/* Section 1: Agreement to Terms */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  01
                </span>
                Agreement to Terms
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                These Terms and Conditions constitute a legally binding agreement between you (whether individually as a student/trainee or on behalf of an enterprise client, developer, or contractor) and <strong>Safranova Solutions</strong>.
              </p>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                By accessing our website (<a href="https://www.safranovasolutions.com" className="text-brand-blue hover:underline font-medium">https://www.safranovasolutions.com</a>), requesting a project quotation, commissioning engineering services, or enrolling in our courses or internships, you acknowledge that you have read, understood, and agreed to be bound by these terms.
              </p>
            </div>

            {/* Section 2: Scope of Engineering Services */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  02
                </span>
                Scope of Engineering &amp; Consultation Services
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Safranova Solutions provides specialized engineering, modeling, and digital solutions including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-brand-secondaryText">
                <li><strong>Building Information Modeling (BIM):</strong> 3D Revit architectural, structural, and MEP modeling across Levels of Development (LOD 200, 300, 350, 400, and 500).</li>
                <li><strong>Clash Detection &amp; Coordination:</strong> Multi-disciplinary spatial audits, Navisworks clash matrices, and builder&rsquo;s work penetration drawings.</li>
                <li><strong>Mechanical, Electrical &amp; Plumbing (MEP):</strong> HVAC heat-load calculations, duct sizing, Single Line Diagrams (SLD), lighting design (DIALux), plumbing water supply, drainage networks, and fire safety systems.</li>
                <li><strong>2D CAD Drafting:</strong> Fabrication spools, shop drawings, and scan-to-BIM conversions adhering to client standards.</li>
                <li><strong>IT Software Solutions:</strong> Web platforms, CAD automation scripts, and custom digital transformation tools.</li>
              </ul>
              <p className="text-xs text-slate-500 italic">
                All engineering deliverables are executed based on explicit project scopes of work (SOW) confirmed in written work orders or signed contracts.
              </p>
            </div>

            {/* Section 3: Client Obligations & Design Inputs */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  03
                </span>
                Client Obligations &amp; Design Inputs
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                To enable timely and accurate engineering delivery, clients agree to:
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs sm:text-sm text-brand-secondaryText">
                <p>• Provide verified architectural schematics, structural grid layouts, equipment cuts, and design criteria on schedule.</p>
                <p>• Review and provide timely feedback or sign-off on submission milestones (Schematic, 60% Coordination, 100% Final Shop Drawings).</p>
                <p>• Notify Safranova Solutions promptly of any changes in on-site dimensions, structural revisions, or equipment schedule alterations.</p>
                <p>• Any scope additions or significant redesigns requested post-approval may incur supplementary revisions and revised delivery timelines.</p>
              </div>
            </div>

            {/* Section 4: Technical Academy & Internship Terms */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  04
                </span>
                Academy Courses &amp; Internship Regulations
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                For students, graduates, and professionals enrolling in our training academy programs (Revit MEP, HVAC, Electrical, AutoCAD, Full-Stack):
              </p>
              <div className="space-y-3 text-sm sm:text-base text-brand-secondaryText">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Enrollment &amp; Attendance:</strong> Candidates must provide authentic identification and maintain a minimum of 80% attendance to qualify for course completion certificates.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Lab Discipline &amp; Software Integrity:</strong> Academy computer labs, design software licenses, and hardware are dedicated educational resources. Unauthorized copying or software misuse is strictly prohibited.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Internships &amp; Live Projects:</strong> Internships require active completion of assigned modeling capstones, clash workshops, and engineering documentation reviews under faculty mentorship.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-brand-blue text-lg mt-0.5 shrink-0">check_circle</span>
                  <span><strong>Course Material Protection:</strong> Syllabi, customized Revit family libraries, course handouts, and proprietary code exercises are provided exclusively for individual student learning and may not be redistributed or commercially sold.</span>
                </div>
              </div>
            </div>

            {/* Section 5: Intellectual Property */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  05
                </span>
                Intellectual Property &amp; Deliverables
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Upon full settlement of agreed contract invoices, the client holds ownership of the customized project drawing sheets, specific 3D coordinated models, and project reports generated specifically for that commissioned facility.
              </p>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Safranova Solutions retains full ownership of its background intellectual property, including proprietary Revit family templates, standardized CAD blocks, parametric Dynamo scripts, internal BIM Execution Protocols (BEP), and training courseware.
              </p>
            </div>

            {/* Section 6: Payment Terms & Invoicing */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  06
                </span>
                Payment Terms, Quotations &amp; Refunds
              </h2>
              <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>• <strong>Project Quotations:</strong> Formal engineering estimates remain valid for thirty (30) days from issuance, after which rates may be subject to review.</p>
                <p>• <strong>Milestone Billing:</strong> Commercial engineering contracts follow agreed milestone invoicing (e.g. advance mobilization, draft clash matrix, final LOD 400 delivery).</p>
                <p>• <strong>Academy Course Fees:</strong> Course registration fees are payable as per the schedule agreed upon enrollment. Fees are non-refundable once the course batch commences and seat reservation is completed.</p>
              </div>
            </div>

            {/* Section 7: Limitation of Professional Liability */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  07
                </span>
                Professional Standards &amp; Liability Limits
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Safranova Solutions delivers its engineering consulting and drafting services exercising reasonable professional skill, care, and diligence in accordance with established industry practices and codes (ASHRAE, NFPA, IEC, IPC, National Building Code).
              </p>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                Final physical installation, contractor site verification, structural integrity of physical framing, and on-site building assembly remain the sole responsibility of the on-site general contractor, installing trade subcontractors, and the client&rsquo;s structural engineer of record. To the maximum extent permitted by applicable law, Safranova Solutions&rsquo; aggregate liability for any direct claim arising from service delivery shall not exceed the professional fees actually paid to Safranova Solutions for the specific disputed scope.
              </p>
            </div>

            {/* Section 8: Governing Law & Jurisdiction */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  08
                </span>
                Governing Law &amp; Jurisdiction
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                These Terms and Conditions and any separate contractual agreements whereby we provide services to you shall be governed by and construed in accordance with the laws of <strong>India</strong>. Any dispute, controversy, or claim arising out of or relating to these terms shall be subject to the exclusive jurisdiction of the competent courts in <strong>Tirunelveli, Tamil Nadu, India</strong>.
              </p>
            </div>

            {/* Section 9: Official Contact Details */}
            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-primaryText flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center text-sm font-black">
                  09
                </span>
                Questions &amp; Official Inquiries
              </h2>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                If you have questions, feedback, or require clarification regarding these Terms and Conditions, please contact our administration office:
              </p>

              <div className="mt-4 p-5 rounded-xl bg-slate-900 text-white space-y-3">
                <h3 className="font-bold text-base text-cyan-400">
                  Safranova Solutions · Administration &amp; Legal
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

export default TermsConditionsPage;
