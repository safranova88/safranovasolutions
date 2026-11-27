import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  category?: string;
  description?: string;
  onOpenEnquiry: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  isOpen,
  onClose,
  title,
  category,
  description,
  onOpenEnquiry,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="bg-white border border-gray-200 rounded-2xl shadow-2xl max-w-xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            <div>
              <span className="text-brand-blue font-bold text-xs uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded inline-block">
                {category || 'Safranova Solutions Overview'}
              </span>
              <h3 className="font-extrabold text-xl sm:text-2xl text-brand-primaryText mt-2 mb-3 leading-tight">
                {title}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                <p>
                  {description || `Safranova Solutions delivers specialized engineering design, multi-trade 3D coordination, and technical training in ${title}.`}
                </p>

                <div className="bg-gray-50 p-4 rounded-xl space-y-2 border border-gray-200">
                  <h4 className="font-bold text-xs text-brand-primaryText uppercase tracking-wider">
                    Key Scope &amp; Deliverables
                  </h4>
                  <ul className="text-xs text-brand-primaryText space-y-2">
                    <li className="flex items-center space-x-2">
                      <span className="material-symbols-outlined text-brand-blue text-base">check_circle</span>
                      <span>Compliance with recognized industry codes (ASHRAE, NFPA, IEC, ISO 19650)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="material-symbols-outlined text-brand-blue text-base">check_circle</span>
                      <span>High-precision modeling, clash detection reports, and fabrication drawings</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="material-symbols-outlined text-brand-blue text-base">check_circle</span>
                      <span>Multi-tiered quality checking and cross-disciplinary coordination</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="material-symbols-outlined text-brand-blue text-base">check_circle</span>
                      <span>On-demand technical consultation and structured project review</span>
                    </li>
                  </ul>
                </div>

                <p>
                  Whether you are seeking engineering outsourcing support or enrolling technical personnel in our academy courses, Safranova Solutions provides structured, evidence-based engineering delivery.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end space-x-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg border border-gray-300 text-brand-primaryText hover:bg-gray-100 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenEnquiry();
                  }}
                  className="px-5 py-2.5 rounded-lg bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  Enquire About This
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
