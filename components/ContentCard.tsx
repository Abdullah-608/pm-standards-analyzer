'use client';

import { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ContentSection, ContentParagraph } from '@/lib/structuredContent';

interface ContentCardProps {
  section: ContentSection;
  chapterTitle: string;
  standardName: string;
  isBookmarked?: boolean;
  onBookmark?: () => void;
  onCopyLink?: () => void;
  isExpanded?: boolean;
  searchQuery?: string;
}

const ContentCard = memo(function ContentCard({
  section,
  chapterTitle,
  standardName,
  isBookmarked = false,
  onBookmark,
  onCopyLink,
  isExpanded: isExpandedProp = false,
  searchQuery = '',
}: ContentCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Sync with parent's isExpanded prop
  useEffect(() => {
    setIsExpanded(isExpandedProp);
  }, [isExpandedProp]);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const highlightText = (text: string) => {
    if (!searchQuery || !text) return text;

    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);

    return (
      <>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i} className="bg-yellow-300 dark:bg-yellow-600 px-1 rounded font-semibold">
              {part}
            </mark>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </>
    );
  };

  const renderParagraph = (para: ContentParagraph) => {
    if (!para || !para.text) return null;
    
    switch (para.type) {
      case 'heading':
        return (
          <h4 key={para.id} className="text-lg font-bold text-stone-800 dark:text-stone-100 mt-4 mb-2">
            {highlightText(para.text)}
          </h4>
        );
      case 'bullet':
        return (
          <li key={para.id} className="text-stone-700 dark:text-stone-300 ml-6 mb-2 list-disc">
            {highlightText(para.text)}
          </li>
        );
      case 'note':
        return (
          <div key={para.id} className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 dark:border-amber-600 p-4 my-4 rounded">
            <p className="text-stone-800 dark:text-stone-200 italic text-sm">{highlightText(para.text)}</p>
          </div>
        );
      default:
        return (
          <p key={para.id} className="text-stone-700 dark:text-stone-300 mb-3 leading-relaxed text-base">
            {highlightText(para.text)}
          </p>
        );
    }
  };

  return (
    <motion.div
      id={`section-${section.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-white dark:bg-stone-800 rounded-xl shadow-md border-2 border-stone-200 dark:border-stone-700 overflow-hidden hover:shadow-xl hover:border-amber-300 dark:hover:border-amber-700 transition-all"
    >
      {/* Card Header */}
      <div
        className="w-full p-6 cursor-pointer select-none hover:bg-stone-50 dark:hover:bg-stone-700/50 transition-colors"
        onClick={toggleExpanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
              <span className="px-2 py-1 bg-stone-100 dark:bg-stone-700 rounded">{standardName}</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>{chapterTitle}</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Page {section.page}</span>
            </div>

            {/* Section Title */}
            <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100 mb-2">
              {highlightText(section.title)}
            </h3>

            {/* Keywords */}
            <div className="flex flex-wrap gap-2 mb-3">
              {section.keywords.map((keyword, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full"
                >
                  {highlightText(keyword)}
                </span>
              ))}
            </div>
          </div>

          {/* Expand/Collapse Icon */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg className="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Card Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-stone-200 dark:border-stone-700 pt-4">
              {/* Content */}
              <div className="max-w-none">
                {section.content && section.content.length > 0 ? (
                  section.content.map(para => renderParagraph(para))
                ) : (
                  <p className="text-stone-500 dark:text-stone-400 italic">No content available for this section</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-stone-200 dark:border-stone-700">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookmark?.();
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    isBookmarked
                      ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300'
                      : 'bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-600'
                  }`}
                  title={isBookmarked ? 'Remove bookmark' : 'Bookmark this section'}
                >
                  <svg className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onCopyLink?.();
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-600 transition-colors"
                  title="Copy link to this section"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  Copy Link
                </button>

                <div className="flex-1"></div>

                <span className="text-sm text-stone-500 dark:text-stone-400">
                  ID: {section.id}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});

export default ContentCard;
