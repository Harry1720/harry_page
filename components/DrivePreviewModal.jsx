"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";

/**
 * Shared modal viewer for Google Drive documents (materials, CV, etc.).
 */
export default function DrivePreviewModal({ doc, onClose }) {
  const { t } = useI18n();

  useEffect(() => {
    if (!doc) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [doc, onClose]);

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-70 bg-black/75 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[88vh] rounded-2xl border border-white/15 overflow-hidden bg-secondary flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 shrink-0">
              <div>
                {doc.category && (
                  <p className="font-mono text-accent/70 text-xs">{doc.category}</p>
                )}
                <h3 className="text-white font-semibold text-base leading-snug">{doc.title}</h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={`https://drive.google.com/file/d/${doc.driveId}/view?usp=sharing`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 text-white/70 hover:text-accent hover:border-accent/50 transition-colors text-sm font-mono"
                  title={t.materials.openGoogleDriveTitle}
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">{t.materials.openInDrive}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 rounded-full border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-white/15 transition-colors"
                  aria-label={t.materials.closeViewer}
                >
                  <X size={17} />
                </button>
              </div>
            </div>
            <iframe
              src={`https://drive.google.com/file/d/${doc.driveId}/preview`}
              className="w-full flex-1"
              allow="autoplay"
              title={doc.title}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
