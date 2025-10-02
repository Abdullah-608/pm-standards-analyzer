'use client';

import { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ContentSection, ContentParagraph } from '@/lib/structuredContent';

interface ContentCardProps {
  section: ContentSection;
  cardNumber: number;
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
  cardNumber,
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
    if (!para || !para.text || para.text.trim() === '') return null;
    
    // Clean the text (remove special characters like �)
    const cleanText = para.text.replace(/�/g, '').trim();
    if (!cleanText) return null;
    
    switch (para.type) {
      case 'heading':
        return (
          <h4 key={para.id} className="text-lg font-bold text-foreground mt-4 mb-2">
            {highlightText(cleanText)}
          </h4>
        );
      case 'bullet':
        return (
          <li key={para.id} className="text-foreground ml-6 mb-2 list-disc">
            {highlightText(cleanText)}
          </li>
        );
      case 'note':
        return (
          <div key={para.id} className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 dark:border-amber-600 p-4 my-4 rounded">
            <p className="text-foreground italic text-sm">{highlightText(cleanText)}</p>
          </div>
        );
      default:
        return (
          <p key={para.id} className="text-foreground mb-3 leading-relaxed text-base">
            {highlightText(cleanText)}
          </p>
        );
    }
  };

  return (
    <motion.div
      id={`section-${section.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-card rounded-xl shadow-md border-2 border-border overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all"
    >
      {/* Card Header */}
      <div
        className="w-full p-6 cursor-pointer select-none hover:bg-secondary/50 transition-colors"
        onClick={toggleExpanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <span className="px-2 py-1 bg-primary/10 text-primary rounded font-medium">{standardName}</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Card {cardNumber}</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Page {section.page}</span>
            </div>

            {/* Section Title */}
            <h3 className="text-xl font-bold text-foreground mb-2">
              {highlightText(section.title)}
            </h3>

            {/* Keywords */}
            {section.keywords && section.keywords.length > 0 && (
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
            )}
          </div>

          {/* Expand/Collapse Icon */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            <div className="px-6 pb-6 border-t border-border pt-4">
              {/* Content */}
              <div className="max-w-none">
                {section.content && section.content.length > 0 ? (
                  <>
                    {section.content.map(para => renderParagraph(para))}
                    {/* Debug info if content renders but appears empty */}
                    {section.content.every(p => !p?.text || p.text.trim() === '' || p.text === '�') && (
                      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-lg p-4">
                        <p className="text-amber-800 dark:text-amber-300 text-sm">
                          ⚠️ This section exists but the content appears to be corrupted or empty in the source data.
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Section ID: {section.id} | Page: {section.page}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                    <p className="text-blue-800 dark:text-blue-300 text-sm">
                      ℹ️ No content data available for this section. This may be a header or reference section.
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookmark?.();
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    isBookmarked
                      ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-600'
                      : 'bg-secondary text-foreground hover:bg-primary/20 border border-border'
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
                  className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-primary/20 transition-colors border border-border"
                  title="Copy link to this section"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  Copy Link
                </button>

                <div className="flex-1"></div>

                <span className="text-xs text-muted-foreground">
                  From Card {cardNumber}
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

