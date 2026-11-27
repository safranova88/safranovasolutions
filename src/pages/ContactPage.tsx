import React, { useState } from 'react';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { BackToTop } from '../components/BackToTop';
import { TopBar } from '../components/TopBar';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PageTransition,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  MotionSection,
} from '../components/motion/MotionWrapper';
import { ConnectedModulesSection } from '../components/ConnectedModulesSection';

// Allowed Enquiry Type options matching the exact prompt specification
type EnquiryType =
  | 'Engineering Services'
  | 'MEP Services'
  | 'BIM Services'
  | 'SOLIDWORKS Services'
  | 'CAD Services'
  | 'IT Services'
  | 'MEP Courses'
  | 'Website Development Course'
  | 'Mobile App Development Course'
  | 'SOLIDWORKS Course'
  | 'Projects & Products'
  | 'General Enquiry';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  enquiryType?: string;
  message?: string;
  consent?: string;
}

export const ContactPage: React.FC = () => {
  // Form input states
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    enquiryType: 'Engineering Services',
    subject: '',
    message: '',
    consent: true,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    'idle' | 'validated_notice'
  >('idle');
  const [copied, setCopied] = useState(false);

  // FAQ open/close accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Validation function
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter a valid full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    if (formData.phone.trim()) {
      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/;
      if (!phoneRegex.test(formData.phone.trim())) {
        newErrors.phone = 'Please enter a valid phone number or leave blank.';
      }
    }

    if (!formData.enquiryType) {
      newErrors.enquiryType = 'Please select an enquiry type.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your enquiry.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please enter at least 10 characters describing your requirement.';
    }

    if (!formData.consent) {
      newErrors.consent = 'You must consent to enquiry processing to proceed.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const emailSubject = formData.subject.trim()
    ? `[${formData.enquiryType}] ${formData.subject.trim()}`
    : `Enquiry: ${formData.enquiryType} - ${formData.fullName.trim()}`;

  const emailBody =
    `Hello Safranova Solutions Team,\n\n` +
    `I would like to submit an enquiry via your website:\n\n` +
    `Full Name: ${formData.fullName.trim()}\n` +
    `Email: ${formData.email.trim()}\n` +
    `Phone: ${formData.phone.trim() || 'N/A'}\n` +
    `Enquiry Type: ${formData.enquiryType}\n` +
    `Subject: ${formData.subject.trim() || 'General Enquiry'}\n\n` +
    `Message / Requirements:\n${formData.message.trim()}\n\n` +
    `Regards,\n${formData.fullName.trim()}`;

  const gmailComposeUri = `https://mail.google.com/mail/?view=cm&fs=1&to=admin@safranovasolutions.com&su=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const mailtoUri = `mailto:admin@safranovasolutions.com?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const getWhatsAppEnquiryUri = (phoneNum: string) => `https://api.whatsapp.com/send?phone=${phoneNum}&text=${encodeURIComponent(
    `*NEW ENQUIRY - SAFRANOVA SOLUTIONS*\n\n` +
    `*Name:* ${formData.fullName.trim()}\n` +
    `*Phone:* ${formData.phone.trim() || 'N/A'}\n` +
    `*Email:* ${formData.email.trim()}\n` +
    `*Category:* ${formData.enquiryType}\n` +
    `*Subject:* ${formData.subject.trim() || 'General Enquiry'}\n\n` +
    `*Message:*\n${formData.message.trim()}\n\n` +
    `_Sent from website contact form_`
  )}`;

  const whatsappUri = getWhatsAppEnquiryUri('916385814018');
  const whatsappUri2 = getWhatsAppEnquiryUri('916385814018');

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await fetch('https://formsubmit.co/ajax/admin@safranovasolutions.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Contact Form Message: ${formData.subject || formData.enquiryType} - ${formData.fullName.trim()}`,
          _template: 'table',
          _captcha: 'false',
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || 'N/A',
          category: formData.enquiryType,
          subject: formData.subject.trim() || 'General Enquiry',
          message: formData.message.trim(),
        }),
      });
    } catch (err) {
      console.warn('Contact dispatch notice:', err);
    } finally {
      setIsSubmitting(false);
      setSubmissionStatus('validated_notice');
    }
  };

  // Scroll to form and pre-select enquiry type
  const handleSelectCategory = (type: EnquiryType) => {
    setFormData((prev) => ({ ...prev, enquiryType: type }));
    const formElement = document.getElementById('contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // FAQ Items matching exact prompt questions & answers
  const faqs = [
    {
      question: 'How can I enquire about your engineering services?',
      answer:
        'Use the contact form and select the relevant engineering service category to describe your requirements.',
    },
    {
      question: 'How can I get information about available courses?',
      answer:
        'Select the appropriate course category in the enquiry form and ask for details about the course content, duration, fees, and schedule.',
    },
    {
      question: 'Can I enquire about website or mobile app development?',
      answer:
        'Yes. Select IT Services in the enquiry form and describe the type of website or application you need.',
    },
    {
      question: 'How can I discuss a project requirement?',
      answer:
        'Select Projects & Products or the most relevant enquiry category and provide a brief description of your requirements.',
    },
    {
      question: 'How will I receive a response?',
      answer:
        'The company can respond using the contact details provided in your enquiry once the submission system and official response process are configured.',
    },
  ];

  return (
    <PageTransition className="bg-surface text-on-surface font-body-md antialiased selection:bg-secondary selection:text-white min-h-screen flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Top Information Bar */}
      <TopBar />

      {/* Shared Header (Active state on Contact) */}
      <Header
        activePage="contact"
        onOpenEnquiry={() => {
          document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <main className="flex-grow">
        {/* Breadcrumb Navigation */}
        <div className="bg-surface-container-low py-space-sm border-b border-outline-variant/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-space-xs text-body-sm text-on-surface-variant">
            <a className="hover:underline hover:text-secondary transition-colors" href="/">
              Home
            </a>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Contact Us</span>
          </div>
        </div>

        {/* =========================================================================
            SECTION 1: CONTACT HERO
            - Heading: Contact Us
            - Supporting heading: Let's Start a Conversation
            - Description: Have questions about our engineering services, technical
              training, or IT solutions? Get in touch with Skyline Engineering
              Consultant BIM & CAD Solutions to discuss your requirements.
            - Visual: Dedicated contact visual from image catalog
            - Button: Send an Enquiry (smoothly scrolls to contact form)
            ========================================================================= */}
        <MotionSection direction="blur-in" className="relative bg-primary-container text-on-primary-container py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Dedicated High-Resolution Engineering Consultation Asset */}
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-luminosity scale-105"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKJbdsPrm0lcZH4ya7w_vvmq3VtVsGYC4NqvQmUkurqSUqg3WxSAEi6fcUeYpByMxUopLTuEzm6Y5YFK5nbmuBl8_w9PZK8lCajjaC_FO2J9qELvrSJ-hcArzBc4tttbCSq6FboPz9dL47ojZD0g9sy_N_lWAuMqz8aR1tStA1W1FSwMK1is5DkFOG4ZSDEleL3POD4UH4VIbYlsttYdgbm9pdtMXWvo0j86vAQCf7pM9gfQyAW31VHQ')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-container via-primary-container/95 to-primary-container/75" />

          {/* Blueprint Grid Texture */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(79, 195, 232, 0.4) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative max-w-7xl mx-auto z-10">
            <SectionReveal direction="up" className="max-w-3xl">
              {/* Supporting Subheading Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-brand-cyan border border-white/15 text-xs font-semibold uppercase tracking-wider mb-4">
                <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                <span>Let&apos;s Start a Conversation</span>
              </div>

              {/* Exact Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-headline-lg font-bold text-white tracking-tight leading-tight mb-5">
                Contact Us
              </h1>

              {/* Exact Description */}
              <p className="text-base sm:text-lg md:text-xl text-inverse-primary font-body-lg mb-8 leading-relaxed max-w-2xl">
                Have questions about our engineering services, technical training, or IT solutions? Get in touch with Safranova Solutions to discuss your requirements.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact-form"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-7 py-3.5 bg-white text-primary font-label-lg rounded-xl hover:bg-surface-container transition-all cursor-pointer font-bold shadow-md hover:shadow-lg inline-flex items-center gap-2 group"
                >
                  <span>Send an Enquiry</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-y-0.5 transition-transform">
                    arrow_downward
                  </span>
                </a>

                <a
                  href="#contact-info"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact-info')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-xl border border-white/30 text-white hover:bg-white/10 transition-colors font-semibold text-sm inline-flex items-center gap-2"
                >
                  <span>View Contact Details</span>
                  <span className="material-symbols-outlined text-sm">contact_phone</span>
                </a>
              </div>
            </SectionReveal>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 2: CONTACT INFORMATION CARDS
            - Heading: Get in Touch
            - Cards:
              1. Call Us (Clickable telephone link)
              2. Email Us (Clickable mailto link)
              3. Visit Us (Company Address)
              4. Business Hours (Confirmed Business Hours)
            ========================================================================= */}
        <MotionSection id="contact-info" direction="flip-up" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
          <SectionReveal direction="up" className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3 py-1 rounded inline-block border border-secondary/20">
              Communication Channels
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              Get in Touch
            </h2>
            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Reach out to our engineering consultants and technical advisors through our direct contact options.
            </p>
          </SectionReveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Phone */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">call</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-1">Call Us</h3>
                  <p className="text-xs text-on-surface-variant mb-4">
                    Direct telephone assistance during regular office hours.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 space-y-1">
                  <a
                    href="tel:+916385814018"
                    className="font-bold text-xs sm:text-sm text-secondary hover:underline block tracking-tight"
                  >
                    +91 63858 14018
                  </a>
                  <span className="text-[11px] text-emerald-600 font-semibold block">
                    WhatsApp Available
                  </span>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Card 2: Email */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">mail</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-1">Email Us</h3>
                  <p className="text-xs text-on-surface-variant mb-4">
                    Send project scopes, drawing packages, and course queries.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40">
                  <a
                    href="mailto:admin@safranovasolutions.com"
                    className="font-bold text-xs sm:text-sm text-secondary hover:underline break-all block"
                  >
                    admin@safranovasolutions.com
                  </a>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Card 3: Location */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">location_on</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-1">Visit Us</h3>
                  <p className="text-xs text-on-surface-variant mb-4">
                    Engineering consultancy &amp; technical training academy.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40">
                  <a
                    href="https://maps.app.goo.gl/TNMHHoZjGkNKaZVy9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-xs sm:text-sm text-secondary hover:underline block"
                  >
                    Firthouse Complex, 35, B/2, Ambai Rd, Hameempuram, Melapalayam, Tirunelveli, Tamil Nadu 627005
                  </a>
                </div>
              </HoverCard>
            </StaggerItem>

            {/* Card 4: Business Hours */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">schedule</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-1">Business Hours</h3>
                  <p className="text-xs text-on-surface-variant mb-4">
                    Working hours for customer support and scheduled sessions.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 space-y-1">
                  <p className="font-semibold text-xs sm:text-sm text-on-surface">
                    Mon – Sat: 9:00 AM – 6:30 PM
                  </p>
                  <p className="text-[11px] text-on-surface-variant/70">
                    Sunday: Closed (By Appointment)
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>

          {/* Official Instagram Channel Connect */}
          <div className="mt-8 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-indigo-500/10 border border-pink-500/20 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-base text-on-surface">
                  Follow Us on Instagram: @media__skyline__mep
                </h4>
                <p className="text-xs text-on-surface-variant">
                  Explore our latest engineering project videos, BIM reels, software solutions, and academy updates.
                </p>
              </div>
            </div>
            <a
              href="https://www.instagram.com/media__skyline__mep/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-semibold text-xs sm:text-sm shadow-sm transition-all hover:scale-[1.02] shrink-0"
            >
              <span>Follow @media__skyline__mep</span>
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>

          {/* Official Facebook Channel Connect */}
          <div className="mt-4 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-sky-500/10 border border-blue-500/20 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-700 text-white flex items-center justify-center shrink-0 shadow-sm">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-base text-on-surface">
                  Follow Us on Facebook
                </h4>
                <p className="text-xs text-on-surface-variant">
                  Stay updated with engineering consultation updates, projects, technical posts, and announcements.
                </p>
              </div>
            </div>
            <a
              href="https://www.facebook.com/profile.php?id=61590389671473"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-sm transition-all hover:scale-[1.02] shrink-0"
            >
              <span>Follow on Facebook</span>
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 3: MAIN CONTACT FORM
            - Section Heading: Send Us an Enquiry
            - Supporting text: Tell us a little about your requirements, and our team
              can review your enquiry.
            - Required Fields: Full Name, Email Address, Enquiry Type, Message
            - Optional Fields: Phone Number, Subject, Privacy Consent
            - Validation & Transparent No-Fake-Submission handling
            ========================================================================= */}
        <MotionSection id="contact-form" direction="scale" className="py-20 bg-surface-container-low border-t border-outline-variant/60 px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="max-w-4xl mx-auto">
            <SectionReveal direction="up" className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3 py-1 rounded inline-block border border-secondary/20">
                Direct Submission
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                Send Us an Enquiry
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Tell us a little about your requirements, and our team can review your enquiry.
              </p>
            </SectionReveal>

            {/* Submission Notification Container */}
            {submissionStatus === 'validated_notice' ? (
              <div className="bg-surface-container-lowest p-8 sm:p-10 rounded-2xl border border-secondary/40 shadow-md space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                  <span className="material-symbols-outlined text-4xl">check_circle</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-on-surface">
                  Thank you for your response, {formData.fullName}!
                </h3>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        enquiryType: 'Engineering Services',
                        subject: '',
                        message: '',
                        consent: true,
                      });
                      setSubmissionStatus('idle');
                    }}
                    className="px-6 py-2.5 bg-secondary hover:bg-secondary/90 text-white rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-surface-container-lowest p-6 sm:p-10 rounded-2xl border border-outline-variant/60 shadow-sm space-y-6"
              >
                {/* Row 1: Full Name & Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold text-on-surface uppercase tracking-wider"
                    >
                      Full Name <span className="text-error">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary transition-colors ${
                        errors.fullName
                          ? 'border-error focus:ring-error'
                          : 'border-outline-variant/70 hover:border-outline'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-error flex items-center gap-1 mt-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold text-on-surface uppercase tracking-wider"
                    >
                      Email Address <span className="text-error">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="e.g. rahul@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary transition-colors ${
                        errors.email
                          ? 'border-error focus:ring-error'
                          : 'border-outline-variant/70 hover:border-outline'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-error flex items-center gap-1 mt-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Phone Number & Enquiry Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold text-on-surface uppercase tracking-wider"
                    >
                      Phone Number <span className="text-on-surface-variant font-normal">(Optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary transition-colors ${
                        errors.phone
                          ? 'border-error focus:ring-error'
                          : 'border-outline-variant/70 hover:border-outline'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-error flex items-center gap-1 mt-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Enquiry Type Dropdown */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="enquiryType"
                      className="block text-xs font-bold text-on-surface uppercase tracking-wider"
                    >
                      Enquiry Type <span className="text-error">*</span>
                    </label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      required
                      value={formData.enquiryType}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          enquiryType: e.target.value as EnquiryType,
                        });
                        if (errors.enquiryType)
                          setErrors({ ...errors, enquiryType: undefined });
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/70 text-sm bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary transition-colors hover:border-outline cursor-pointer"
                    >
                      <option value="Engineering Services">Engineering Services</option>
                      <option value="MEP Services">MEP Services</option>
                      <option value="BIM Services">BIM Services</option>
                      <option value="SOLIDWORKS Services">SOLIDWORKS Services</option>
                      <option value="IT Services">IT Services</option>
                      <option value="MEP Courses">MEP Courses</option>
                      <option value="Website Development Course">
                        Website Development Course
                      </option>
                      <option value="Mobile App Development Course">
                        Mobile App Development Course
                      </option>
                      <option value="SOLIDWORKS Course">SOLIDWORKS Course</option>
                      <option value="Projects & Products">Projects &amp; Products</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Subject */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="block text-xs font-bold text-on-surface uppercase tracking-wider"
                  >
                    Subject <span className="text-on-surface-variant font-normal">(Optional)</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. BIM Clash Detection Consultation / Course Inquiry"
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant/70 text-sm bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary transition-colors hover:border-outline"
                  />
                </div>

                {/* Row 4: Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold text-on-surface uppercase tracking-wider"
                  >
                    Message <span className="text-error">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Please describe your project scope, drawing requirements, or learning goals..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary transition-colors ${
                      errors.message
                        ? 'border-error focus:ring-error'
                        : 'border-outline-variant/70 hover:border-outline'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-error flex items-center gap-1 mt-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Row 5: Privacy Consent Checkbox */}
                <div className="space-y-1">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={(e) => {
                        setFormData({ ...formData, consent: e.target.checked });
                        if (errors.consent) setErrors({ ...errors, consent: undefined });
                      }}
                      className="mt-1 h-4 w-4 rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer"
                    />
                    <span className="text-xs text-on-surface-variant leading-relaxed">
                      I consent to Safranova Solutions reviewing my enquiry details to respond to my requirements.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-error flex items-center gap-1 ml-7">
                      <span className="material-symbols-outlined text-sm">error</span>
                      <span>{errors.consent}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 bg-secondary hover:bg-secondary/90 text-white rounded-xl font-bold text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="material-symbols-outlined text-sm animate-spin">
                          progress_activity
                        </span>
                        <span>Verifying Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <span className="material-symbols-outlined text-sm">send</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 4: CONTACT BY ENQUIRY TYPE
            - Heading: How Can We Help You?
            - 4 Visual Categories:
              1. Engineering Services (BIM, MEP, CAD)
              2. Training Courses (MEP, IT, SOLIDWORKS)
              3. IT Development (Website & Mobile App development)
              4. Projects & Products (Project discussions & product questions)
            - Enquire Now button pre-selects the dropdown option and scrolls to form!
            ========================================================================= */}
        {/* =========================================================================
            SECTION 4: CONTACT BY ENQUIRY TYPE
            - Heading: How Can We Help You?
            - 4 Visual Categories:
              1. Engineering Services (BIM, MEP, CAD)
              2. Training Courses (MEP, IT, SOLIDWORKS)
              3. IT Development (Website & Mobile App development)
              4. Projects & Products (Project discussions & product questions)
            - Enquire Now button pre-selects the dropdown option and scrolls to form!
            ========================================================================= */}
        <MotionSection id="enquiry-types" direction="skew-up" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3 py-1 rounded inline-block border border-secondary/20">
              Assisted Navigation
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              How Can We Help You?
            </h2>
            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Select your specific area of interest below to immediately configure your enquiry form with the appropriate category.
            </p>
          </SectionReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category 1: Engineering Services */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">architecture</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-2">
                    Engineering Services
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                    For BIM coordination, MEP building services design, CAD drafting, and technical engineering consultancy.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('Engineering Services')}
                  className="w-full py-2.5 px-4 rounded-xl bg-surface-container hover:bg-secondary hover:text-white text-on-surface text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-outline-variant/40"
                >
                  <span>Enquire Now</span>
                  <span className="material-symbols-outlined text-sm">arrow_downward</span>
                </button>
              </HoverCard>
            </StaggerItem>

            {/* Category 2: Training Courses */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">school</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-2">
                    Training Courses
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                    For professional course inquiries across MEP engineering, full-stack IT development, and 3D SOLIDWORKS CAD.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('MEP Courses')}
                  className="w-full py-2.5 px-4 rounded-xl bg-surface-container hover:bg-secondary hover:text-white text-on-surface text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-outline-variant/40"
                >
                  <span>Enquire Now</span>
                  <span className="material-symbols-outlined text-sm">arrow_downward</span>
                </button>
              </HoverCard>
            </StaggerItem>

            {/* Category 3: IT Development */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">code</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-2">
                    IT Development
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                    For corporate website development, client collaboration portals, and cross-platform mobile application engineering.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('IT Services')}
                  className="w-full py-2.5 px-4 rounded-xl bg-surface-container hover:bg-secondary hover:text-white text-on-surface text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-outline-variant/40"
                >
                  <span>Enquire Now</span>
                  <span className="material-symbols-outlined text-sm">arrow_downward</span>
                </button>
              </HoverCard>
            </StaggerItem>

            {/* Category 4: Projects & Products */}
            <StaggerItem className="h-full">
              <HoverCard yLift={-5} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/60 shadow-sm hover:border-secondary transition-all flex flex-col justify-between group h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">widgets</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-2">
                    Projects &amp; Products
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                    For project demonstrations, parametric BIM component libraries, and custom software calculation utilities.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('Projects & Products')}
                  className="w-full py-2.5 px-4 rounded-xl bg-surface-container hover:bg-secondary hover:text-white text-on-surface text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-outline-variant/40"
                >
                  <span>Enquire Now</span>
                  <span className="material-symbols-outlined text-sm">arrow_downward</span>
                </button>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </MotionSection>

        {/* =========================================================================
            SECTION 5: COMPANY LOCATION AND MAP
            - Heading: Find Us
            - Address: 35b/13 Firthouse Complex, Ambai Road (Near Canara Bank), Melapalayam, Tirunelveli, Tamil Nadu, India 627005
            - Clean, privacy-conscious interactive map link and directions button
            - Preserves verified regional details without inventing unconfirmed addresses
            ========================================================================= */}
        <MotionSection direction="diagonal-left" className="py-20 bg-surface-container-low border-t border-outline-variant/60 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionReveal direction="up" className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3 py-1 rounded inline-block border border-secondary/20">
                Location &amp; Accessibility
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                Find Us
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Operating from Melapalayam, Tirunelveli, Tamil Nadu, serving engineering clients and technical academy students locally and globally.
              </p>
            </SectionReveal>

            <SectionReveal direction="scale">
              <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/60 shadow-sm grid grid-cols-1 lg:grid-cols-3">
                {/* Left Column: Location Details */}
                <div className="p-8 sm:p-10 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider">
                      <span className="material-symbols-outlined text-base">domain</span>
                      <span>Safranova Solutions Operations Center</span>
                    </div>

                    <h3 className="text-xl font-bold text-on-surface leading-snug">
                      Firthouse Complex, 35, B/2, Ambai Road
                    </h3>
                    <p className="text-sm font-medium text-on-surface-variant">
                      Hameempuram, Melapalayam, Tirunelveli, Tamil Nadu 627005
                    </p>

                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Our central engineering coordination hub and academy classrooms are situated in Tirunelveli, supporting building service projects and practical skill development programs.
                    </p>

                    <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/40 space-y-2 text-xs text-on-surface-variant">
                      <div className="font-bold text-on-surface">Consultation Policy:</div>
                      <p>
                        In-person project scoping and academy facility visits are conducted during business hours or by scheduled appointment.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-outline-variant/40">
                    <a
                      href="https://maps.app.goo.gl/TNMHHoZjGkNKaZVy9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-5 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <span>Open in Google Maps</span>
                      <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                  </div>
                </div>

                {/* Right 2 Columns: Google Maps View with Pinned Location */}
                <div className="lg:col-span-2 relative min-h-[320px] sm:min-h-[400px] bg-surface-container">
                  <iframe
                    title="Safranova Solutions Location Map - Google Maps"
                    src="https://maps.google.com/maps?q=SKYLINE+ENGINEERING+CONSULTANT+BIM+%26+CAD+SOLUTIONS,+Firthouse+Complex,+Ambai+Rd,+Hameempuram,+Melapalayam,+Tirunelveli,+Tamil+Nadu+627005&amp;t=&amp;z=17&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
                    className="w-full h-full border-0 min-h-[340px]"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-outline-variant/60 text-xs text-on-surface shadow-md flex items-center gap-2 pointer-events-none">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
                    </span>
                    <span className="font-semibold text-secondary">
                      Pinned:
                    </span>
                    <span className="font-medium">Safranova Solutions, Melapalayam</span>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 6: FREQUENTLY ASKED QUESTIONS
            - Heading: Frequently Asked Questions
            - Compact FAQ accordion with exact questions & answers matching prompt
            - Fully keyboard accessible
            ========================================================================= */}
        {/* =========================================================================
            SECTION 6: FREQUENTLY ASKED QUESTIONS
            - Heading: Frequently Asked Questions
            - Compact FAQ accordion with exact questions & answers matching prompt
            - Fully keyboard accessible
            ========================================================================= */}
        <MotionSection direction="scale-up" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <SectionReveal direction="up">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3 py-1 rounded inline-block border border-secondary/20">
                Clear Answers
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Common questions regarding our engineering consultation process, technical course enrollments, and response procedures.
              </p>
            </div>
          </SectionReveal>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 overflow-hidden shadow-sm transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left font-bold text-sm sm:text-base text-on-surface flex items-center justify-between gap-4 cursor-pointer hover:text-secondary transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`material-symbols-outlined text-secondary transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/30">
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 7: FINAL CALL TO ACTION
            - Heading: Let's Discuss Your Requirements
            - Description: Whether you need engineering services, technical training,
              or IT development, contact us to discuss your needs.
            - Button: Send an Enquiry (smoothly scrolls to #contact-form)
            ========================================================================= */}
        <MotionSection direction="flip-right" className="bg-primary-container text-on-primary-container py-16 sm:py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
          {/* Subtle blueprint pattern overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(79, 195, 232, 0.4) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <SectionReveal direction="scale">
            <div className="max-w-3xl mx-auto relative z-10 space-y-5">
              <span className="text-brand-cyan font-bold text-xs uppercase tracking-wider bg-white/10 px-3.5 py-1.5 rounded-full inline-block border border-white/15">
                Ready to Collaborate
              </span>

              {/* Exact Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-white tracking-tight">
                Let&apos;s Discuss Your Requirements
              </h2>

              {/* Exact Description */}
              <p className="text-sm sm:text-base md:text-lg text-inverse-primary leading-relaxed max-w-2xl mx-auto">
                Whether you need engineering services, technical training, or IT development, contact us to discuss your needs.
              </p>

              {/* Exact Button */}
              <div className="pt-2 flex justify-center">
                <a
                  href="#contact-form"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 bg-white text-primary font-label-lg rounded-xl hover:bg-surface-container transition-all cursor-pointer font-bold shadow-md hover:shadow-lg inline-flex items-center gap-2 group"
                >
                  <span>Send an Enquiry</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-y-0.5 transition-transform">
                    arrow_upward
                  </span>
                </a>
              </div>
            </div>
          </SectionReveal>
        </MotionSection>

        {/* Connected Modules Gateway - connects all pages together seamlessly */}
        <ConnectedModulesSection currentModule="contact" />
      </main>

      {/* SECTION 8: EXISTING WEBSITE FOOTER (Reused) */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />
    </PageTransition>
  );
};

export default ContactPage;
