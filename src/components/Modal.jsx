import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Shared popup used by Projects & Certifications.
 * - Rendered through a portal on <body> so it always sits ABOVE the navbar
 *   (sections create their own stacking context, which used to trap it).
 * - Closes on backdrop click and on Escape, and locks page scroll while open.
 */
const Modal = ({ open, onClose, children, title, maxWidth = 'max-w-2xl' }) => {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const modal = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 modal-scrim"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ scale: 0.94, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 24 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${maxWidth} max-h-[82vh] sm:max-h-[80vh] preserve-3d`}
          >
            {/* Close button stays outside the scroll area, pinned to the corner */}
            <button
              onClick={onClose}
              className="absolute -top-2 right-0 sm:-top-3 sm:-right-2 z-20 p-2 rounded-full bg-accent-gradient text-accentContrast shadow-glow-accent hover:scale-110 active:scale-95 transition-transform cursor-pointer"
              aria-label="Close popup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="glass-card rounded-2xl sm:rounded-3xl max-h-[82vh] sm:max-h-[80vh] overflow-y-auto p-4 sm:p-6 text-cream">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modal, document.body);
};

export default Modal;
