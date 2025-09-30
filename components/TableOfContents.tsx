'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Chapter } from '@/lib/standardsMetadata';

interface TableOfContentsProps {
  chapters: Chapter[];
  currentPage: number;
  onNavigate: (page: number, sectionId: string) => void;
  onClose?: () => void;
}

export default function TableOfContents({ chapters, currentPage, onNavigate, onClose }: TableOfContentsProps) {
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set(['auto-expand-first']));

  const toggleChapter = (chapterId: string) => {
    const newExpanded = new Set(expandedChapters);
    if (newExpanded.has(chapterId)) {
      newExpanded.delete(chapterId);
    } else {
      newExpanded.add(chapterId);
    }
    setExpandedChapters(newExpanded);
  };

  const isCurrentSection = (page: number) => {
    return Math.abs(currentPage - page) <= 2; // Highlight if within 2 pages
  };

  return (
    <div className="h-full flex flex-col bg-stone-50 dark:bg-stone-900 border-r border-stone-300 dark:border-stone-700">
      {/* Header */}
      <div className="p-4 border-b border-stone-300 dark:border-stone-700 flex items-center justify-between">
        <h2 className="font-bold text-lg text-stone-800 dark:text-stone-100 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          Table of Contents
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-1 hover:bg-stone-200 dark:hover:bg-stone-700 rounded transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* TOC Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-2">
          {chapters.map((chapter) => {
            const isExpanded = expandedChapters.has(chapter.id);
            const isChapterCurrent = isCurrentSection(chapter.page);

            return (
              <div key={chapter.id}>
                {/* Chapter */}
                <button
                  onClick={() => {
                    toggleChapter(chapter.id);
                    onNavigate(chapter.page, chapter.id);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between ${
                    isChapterCurrent
                      ? 'bg-stone-700 dark:bg-stone-600 text-stone-50 font-semibold'
                      : 'hover:bg-stone-200 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  <div className="flex items-center gap-2 flex-1">
                    <svg
                      className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="text-sm">{chapter.title}</span>
                  </div>
                  <span className="text-xs opacity-70">p.{chapter.page}</span>
                </button>

                {/* Sections */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-6 mt-1 space-y-1">
                        {chapter.sections.map((section) => {
                          const isSectionCurrent = isCurrentSection(section.page);

                          return (
                            <button
                              key={section.id}
                              onClick={() => onNavigate(section.page, section.id)}
                              className={`w-full text-left px-3 py-1.5 rounded-md transition-all text-sm ${
                                isSectionCurrent
                                  ? 'bg-amber-100 dark:bg-stone-700 text-stone-800 dark:text-stone-100 font-medium'
                                  : 'hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-400'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="flex-1">{section.title}</span>
                                <span className="text-xs opacity-70">p.{section.page}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Current Location Info */}
      <div className="p-4 border-t border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-800">
        <div className="text-xs text-stone-600 dark:text-stone-400">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Currently on page {currentPage}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
