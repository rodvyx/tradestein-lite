import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ImageLightbox({ src, onClose }) {
  // Prevent background scroll
  useEffect(() => {
    if (src) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [src]);

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white text-3xl z-[1000]"
          >
            ×
          </button>

          {/* Image container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[90vh] w-auto h-auto overflow-hidden rounded-2xl shadow-xl"
          >
            <img
              src={src}
              alt="preview"
              className="w-auto h-full max-h-[90vh] object-contain rounded-2xl"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
