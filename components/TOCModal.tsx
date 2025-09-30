'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface TOCModalProps {
  isOpen: boolean;
  onClose: () => void;
  tocItems: Array<{ title: string; page: number }>;
  onPageSelect: (page: number) => void;
  currentPage: number;
}

export default function TOCModal({ isOpen, onClose, tocItems, onPageSelect, currentPage }: TOCModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-stone-50 dark:bg-stone-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden border-2 border-stone-300 dark:border-stone-700"
        >
          {/* Header */}
          <div className="bg-stone-100 dark:bg-stone-900 px-6 py-4 border-b border-stone-300 dark:border-stone-700">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-100 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                </svg>
                Table of Contents
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-lg transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6 text-stone-700 dark:text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* TOC List */}
          <div className="overflow-y-auto p-6" style={{ maxHeight: 'calc(80vh - 80px)' }}>
            <nav className="space-y-2">
              {tocItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    onPageSelect(item.page);
                    onClose();
                  }}
                  className={`w-full text-left px-5 py-4 rounded-lg transition-all ${
                    currentPage === item.page
                      ? 'bg-stone-600 text-stone-50 shadow-md font-semibold'
                      : 'hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base">{item.title}</span>
                    <span className={`text-sm px-3 py-1 rounded-full ${
                      currentPage === item.page
                        ? 'bg-stone-500 text-stone-100'
                        : 'bg-stone-200 dark:bg-stone-600 text-stone-600 dark:text-stone-300'
                    }`}>
                      Page {item.page}
                    </span>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
