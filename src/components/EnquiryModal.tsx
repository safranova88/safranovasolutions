import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
}

const COMPANY_PHONE = '+91 63858 14018';
const WHATSAPP_NUMBER = '916385814018';
const COMPANY_EMAIL = 'admin@safranovasolutions.com';

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultSubject,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(defaultSubject || 'Engineering Services');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');
  const [messageError, setMessageError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submissionMethod, setSubmissionMethod] = useState<'email' | 'whatsapp' | null>(null);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  useEffect(() => {
    if (defaultSubject) {
      if (defaultSubject.includes('Course') || defaultSubject.includes('Training') || defaultSubject.includes('Academy') || defaultSubject.includes('Syllabus')) {
        setCategory('Technical Training');
      } else if (defaultSubject.includes('IT') || defaultSubject.includes('Web') || defaultSubject.includes('App') || defaultSubject.includes('Software')) {
        setCategory('IT Services');
      } else if (defaultSubject.includes('Product') || defaultSubject.includes('SOLIDWORKS')) {
        setCategory('Product Design');
      } else {
        setCategory('Engineering Services');
      }
    }
  }, [defaultSubject, isOpen]);

  const validateEmail = (val: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(val);
  };

  const validatePhone = (val: string) => {
    const clean = val.replace(/\D/g, '');
    return clean.length >= 7;
  };

  const getWhatsAppMessage = () => {
    const customerName = fullName.trim();
    const customerPhone = phone.trim();
    const customerEmail = email.trim();
    const customerCategory = category;
    const customerMessage = message.trim() || 'I would like more information on this service/course.';

    return `New Website Enquiry – Safranova Solutions
━━━━━━━━━━━━━━━━━━
Customer Details
Name: ${customerName}
Phone: ${customerPhone}
Email: ${customerEmail}
Enquiry Details
Category: ${customerCategory}
Message:
${customerMessage}
━━━━━━━━━━━━━━━━━━
Website: https://www.safranovasolutions.com
Thank you for contacting Safranova Solutions!`;
  };

  const getWhatsAppUrl = (number: string = WHATSAPP_NUMBER) => {
    return `https://wa.me/${number}?text=${encodeURIComponent(getWhatsAppMessage())}`;
  };

  const getMailtoUrl = () => {
    const subject = `[Website Enquiry] ${category} - ${fullName.trim()}`;
    const body =
      `Hello Safranova Solutions Team,\n\n` +
      `I am submitting an enquiry through your official website:\n\n` +
      `Full Name: ${fullName.trim()}\n` +
      `Phone Number: ${phone.trim()}\n` +
      `Email Address: ${email.trim()}\n` +
      `Enquiry Category: ${category}\n\n` +
      `Project Details / Query:\n${message.trim()}\n\n` +
      `Best regards,\n${fullName.trim()}`;
    return `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const validateForm = () => {
    let valid = true;

    if (!fullName.trim()) {
      setNameError('Please enter your full name');
      valid = false;
    } else {
      setNameError('');
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address (e.g. name@domain.com)');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!validatePhone(phone)) {
      setPhoneError('Please enter a valid phone number (at least 7 digits)');
      valid = false;
    } else {
      setPhoneError('');
    }

    if (!message.trim()) {
      setMessageError('Please enter a short description of your query');
      valid = false;
    } else {
      setMessageError('');
    }

    return valid;
  };

  // Submit via WhatsApp
  const handleWhatsAppSubmit = (e?: React.MouseEvent, targetNumber: string = WHATSAPP_NUMBER) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    setSubmissionMethod('whatsapp');
    setSubmitted(true);

    // Open WhatsApp in new tab
    window.open(getWhatsAppUrl(targetNumber), '_blank');
  };

  const [copiedModal, setCopiedModal] = useState(false);

  const getGmailComposeUrl = () => {
    const subject = `[Website Enquiry] ${category} - ${fullName.trim()}`;
    const body =
      `Hello Safranova Solutions Team,\n\n` +
      `New enquiry details from website:\n\n` +
      `Full Name: ${fullName.trim()}\n` +
      `Phone Number: ${phone.trim()}\n` +
      `Email Address: ${email.trim()}\n` +
      `Category: ${category}\n\n` +
      `Message / Requirements:\n${message.trim()}\n\n` +
      `Regards,\n${fullName.trim()}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${COMPANY_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  // Submit via Email directly to owner's email address without opening external mail apps
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSendingEmail(true);
    setSubmissionMethod('email');

    try {
      await fetch(`https://formsubmit.co/ajax/${COMPANY_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Safranova Solutions Enquiry: ${category} - ${fullName.trim()}`,
          _template: 'table',
          _captcha: 'false',
          name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          category: category,
          message: message.trim(),
        }),
      });
    } catch (err) {
      console.warn('Form dispatch notice:', err);
    } finally {
      setIsSendingEmail(false);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmissionMethod(null);
    setCopiedModal(false);
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setNameError('');
    setEmailError('');
    setPhoneError('');
    setMessageError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="bg-white border border-gray-200 rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative z-10 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleReset}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            {submitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <span className="material-symbols-outlined text-4xl">check_circle</span>
                </div>
                
                <h3 className="font-extrabold text-xl sm:text-2xl text-brand-primaryText">
                  Thank you for your response, {fullName}!
                </h3>

                <div className="pt-2">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-semibold transition-colors cursor-pointer shadow-sm"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-5 space-y-1">
                  <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded inline-block">
                    Get in Touch
                  </span>
                  <h3 className="font-extrabold text-xl sm:text-2xl text-brand-primaryText">
                    Project &amp; Training Enquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-secondaryText">
                    Choose to send your requirements via <strong>WhatsApp</strong> for immediate response or <strong>Email</strong>.
                  </p>
                </div>

                <form onSubmit={handleEmailSubmit} className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-brand-primaryText mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (nameError) setNameError('');
                      }}
                      placeholder="e.g. Rajesh Kumar"
                      className={`w-full px-3.5 py-2.5 rounded-lg border ${
                        nameError ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
                      } text-brand-primaryText text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all`}
                    />
                    {nameError && (
                      <p className="text-[11px] text-red-600 mt-1">{nameError}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-brand-primaryText mb-1"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError('');
                        }}
                        placeholder="name@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-lg border ${
                          emailError ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
                        } text-brand-primaryText text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all`}
                      />
                      {emailError && (
                        <p className="text-[11px] text-red-600 mt-1">{emailError}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-brand-primaryText mb-1"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (phoneError) setPhoneError('');
                        }}
                        placeholder="+91 94884 25688"
                        className={`w-full px-3.5 py-2.5 rounded-lg border ${
                          phoneError ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
                        } text-brand-primaryText text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all`}
                      />
                      {phoneError && (
                        <p className="text-[11px] text-red-600 mt-1">{phoneError}</p>
                      )}
                    </div>
                  </div>

                  {/* Enquiry Category */}
                  <div>
                    <label
                      htmlFor="category"
                      className="block text-xs font-semibold text-brand-primaryText mb-1"
                    >
                      Enquiry Category *
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-gray-50 text-brand-primaryText text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all cursor-pointer font-medium"
                    >
                      <option value="Engineering Services">Engineering Services (MEP, BIM, CAD)</option>
                      <option value="Technical Training">Technical Training (Safranova Academy)</option>
                      <option value="IT Services">IT Services &amp; Digital Solutions</option>
                      <option value="Product Design">SOLIDWORKS &amp; Product Design</option>
                      <option value="General Consultation">General Consultation / Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-brand-primaryText mb-1"
                    >
                      Message / Requirements *
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (messageError) setMessageError('');
                      }}
                      placeholder="Briefly describe your project requirements, course interest, or query..."
                      className={`w-full px-3.5 py-2.5 rounded-lg border ${
                        messageError ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
                      } text-brand-primaryText text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all resize-none`}
                    />
                    {messageError && (
                      <p className="text-[11px] text-red-600 mt-1">{messageError}</p>
                    )}
                  </div>

                  {/* Dual Action Submit Bar */}
                  <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-semibold transition-colors cursor-pointer text-center order-3 sm:order-1"
                    >
                      Cancel
                    </button>

                    <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2.5 order-1 sm:order-2">
                      {/* WhatsApp Button */}
                      <button
                        type="button"
                        onClick={handleWhatsAppSubmit}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer"
                        title="Open WhatsApp chat with pre-filled message"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                        </svg>
                        <span>Send via WhatsApp</span>
                      </button>

                      {/* Email Submit Button */}
                      <button
                        type="submit"
                        disabled={isSendingEmail}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-brand-blue hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer"
                        title="Send enquiry via Email"
                      >
                        <span className="material-symbols-outlined text-sm">
                          {isSendingEmail ? 'hourglass_top' : 'send'}
                        </span>
                        <span>{isSendingEmail ? 'Sending...' : 'Send via Email'}</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

