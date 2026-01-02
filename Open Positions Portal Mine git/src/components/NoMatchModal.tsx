import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Briefcase } from 'lucide-react';

interface NoMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadCV: () => void;
  onViewJobOpenings: () => void;
}

export function NoMatchModal({ isOpen, onClose, onUploadCV, onViewJobOpenings }: NoMatchModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="border-b border-gray-200 p-6 flex items-center justify-between">
              <h3 className="text-gray-900">No Match Found</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 space-y-6">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto border border-amber-200">
                  <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-2">Your profile doesn't match this position</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    We couldn't find a strong match between your CV and the job requirements. You can try uploading a different CV or explore other job openings.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={onUploadCV}
                  className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl transition-all shadow-sm hover:shadow-lg hover:shadow-[#0066FF]/20"
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload Different CV</span>
                </button>
                <button
                  onClick={onViewJobOpenings}
                  className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-700 rounded-xl transition-all shadow-sm"
                >
                  <Briefcase className="w-5 h-5" />
                  <span>View Other Job Openings</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
