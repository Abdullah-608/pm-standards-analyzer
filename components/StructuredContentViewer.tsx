'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import ContentCard from './ContentCard';
import Toast from './Toast';
import type { StructuredStandard, ContentChapter, ContentSection } from '@/lib/structuredContent';

interface StructuredContentViewerProps {
  standard: StructuredStandard;
  searchQuery?: string;
  initialSectionId?: string;
  onMatchCountChange?: (total: number, current: number) => void;
}

export default function StructuredContentViewer({
  standard,
  searchQuery = '',
  initialSectionId,
  onMatchCountChange,
}: StructuredContentViewerProps) {
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [bookmarkedSections, setBookmarkedSections] = useState<Set<string>>(new Set());
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [matchingSections, setMatchingSections] = useState<ContentSection[]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);

  useEffect(() => {
    // Load bookmarks from localStorage
    const saved = localStorage.getItem(`bookmarks-${standard.id}`);
    if (saved) {
      setBookmarkedSections(new Set(JSON.parse(saved)));
    }

    // Auto-expand if initial section provided
    if (initialSectionId) {
      setExpandedSections(new Set([initialSectionId]));
      // Find and expand the parent chapter
      for (const chapter of standard.chapters) {
        const hasSection = chapter.sections.some(s => s.id === initialSectionId);
        if (hasSection) {
          setExpandedChapters(new Set([chapter.id]));
          break;
        }
      }
    }
  }, [standard.id, standard.chapters, initialSectionId]);

  // Handle search and find matching sections
  useEffect(() => {
    if (searchQuery && searchQuery.trim() && standard.chapters) {
      const matches: ContentSection[] = [];
      const query = searchQuery.toLowerCase().trim();

      for (const chapter of standard.chapters) {
        if (chapter.sections && Array.isArray(chapter.sections)) {
          for (const section of chapter.sections) {
            if (!section) continue;
            
            const titleMatch = section.title?.toLowerCase().includes(query) || false;
            const keywordMatch = section.keywords?.some(kw =>
              kw?.toLowerCase().includes(query)
            ) || false;
            const contentMatch = section.content?.some(p =>
              p?.text?.toLowerCase().includes(query)
            ) || false;

            if (titleMatch || keywordMatch || contentMatch) {
              matches.push(section);
            }
          }
        }
      }

      setMatchingSections(matches);
      setCurrentMatchIndex(0);
      
      if (onMatchCountChange) {
        onMatchCountChange(matches.length, 0);
      }

      // Auto-expand first match
      if (matches.length > 0) {
        setExpandedSections(new Set([matches[0].id]));
        // Find and expand parent chapter
        for (const chapter of standard.chapters) {
          const hasSection = chapter.sections?.some(s => s?.id === matches[0].id);
          if (hasSection) {
            setExpandedChapters(new Set([chapter.id]));
            break;
          }
        }
        // Scroll to it
        setTimeout(() => {
          const element = document.getElementById(`section-${matches[0].id}`);
          element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    } else {
      setMatchingSections([]);
      setCurrentMatchIndex(0);
      if (onMatchCountChange) {
        onMatchCountChange(0, 0);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const navigateToSection = useCallback((section: ContentSection) => {
    // Close all sections, open only this one
    setExpandedSections(new Set([section.id]));
    
    // Find and expand parent chapter
    for (const chapter of standard.chapters) {
      const hasSection = chapter.sections?.some(s => s.id === section.id);
      if (hasSection) {
        setExpandedChapters(new Set([chapter.id]));
        break;
      }
    }

    // Scroll to section
    setTimeout(() => {
      const element = document.getElementById(`section-${section.id}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }, [standard.chapters]);

  // Handle navigation events
  useEffect(() => {
    const handleNext = () => {
      if (matchingSections.length === 0) return;
      const nextIndex = (currentMatchIndex + 1) % matchingSections.length;
      setCurrentMatchIndex(nextIndex);
      navigateToSection(matchingSections[nextIndex]);
      if (onMatchCountChange) {
        onMatchCountChange(matchingSections.length, nextIndex);
      }
    };

    const handlePrev = () => {
      if (matchingSections.length === 0) return;
      const prevIndex = currentMatchIndex === 0 ? matchingSections.length - 1 : currentMatchIndex - 1;
      setCurrentMatchIndex(prevIndex);
      navigateToSection(matchingSections[prevIndex]);
      if (onMatchCountChange) {
        onMatchCountChange(matchingSections.length, prevIndex);
      }
    };

    window.addEventListener('structuredNextMatch', handleNext);
    window.addEventListener('structuredPrevMatch', handlePrev);

    return () => {
      window.removeEventListener('structuredNextMatch', handleNext);
      window.removeEventListener('structuredPrevMatch', handlePrev);
    };
  }, [matchingSections, currentMatchIndex, onMatchCountChange, navigateToSection]);

  const toggleChapter = useCallback((chapterId: string) => {
    setExpandedChapters(prev => {
      const newExpanded = new Set(prev);
      if (newExpanded.has(chapterId)) {
        newExpanded.delete(chapterId);
      } else {
        newExpanded.add(chapterId);
      }
      return newExpanded;
    });
  }, []);

  const toggleBookmark = useCallback((sectionId: string) => {
    setBookmarkedSections(prev => {
      const newBookmarks = new Set(prev);
      if (newBookmarks.has(sectionId)) {
        newBookmarks.delete(sectionId);
      } else {
        newBookmarks.add(sectionId);
      }
      localStorage.setItem(`bookmarks-${standard.id}`, JSON.stringify(Array.from(newBookmarks)));
      return newBookmarks;
    });
  }, [standard.id]);

  const copyDeepLink = useCallback((section: ContentSection) => {
    const url = new URL(window.location.href);
    url.searchParams.set('section', section.id);
    url.searchParams.set('page', section.page.toString());
    navigator.clipboard.writeText(url.toString());
    
    setToastMessage(`Link copied: ${section.title}`);
    setShowToast(true);
  }, []);

  const filterSections = useCallback((chapter: ContentChapter): ContentSection[] => {
    let sections = chapter.sections;

    // Filter by bookmarks if enabled
    if (showBookmarksOnly) {
      sections = sections.filter(section => bookmarkedSections.has(section.id));
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      sections = sections.filter(section => {
        const titleMatch = section.title?.toLowerCase().includes(query) || false;
        const keywordMatch = section.keywords?.some(kw =>
          kw?.toLowerCase().includes(query)
        ) || false;
        const contentMatch = section.content?.some(para =>
          para?.text?.toLowerCase().includes(query)
        ) || false;

        return titleMatch || keywordMatch || contentMatch;
      });
    }

    return sections;
  }, [showBookmarksOnly, searchQuery, bookmarkedSections]);


  return (
    <div className="h-full w-full overflow-y-auto bg-background p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {standard.title}
        </h1>
        <p className="text-muted-foreground">{standard.description}</p>
        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Version: {standard.version}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {standard.totalPages} pages
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              {bookmarkedSections.size} bookmarks
            </span>
          </div>

          {/* Bookmarks Toggle Button */}
          <button
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
              showBookmarksOnly
                ? 'bg-amber-500 text-white hover:bg-amber-600 border border-amber-600'
                : 'bg-secondary text-foreground hover:bg-primary/20 border border-border'
            }`}
          >
            <svg className="w-5 h-5" fill={showBookmarksOnly ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            {showBookmarksOnly ? 'Show All' : `Show Bookmarks (${bookmarkedSections.size})`}
          </button>
        </div>
      </div>

      {searchQuery && (
        <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-lg">
          <p className="text-sm text-foreground">
            Showing results for: <strong className="text-amber-800 dark:text-amber-300">{searchQuery}</strong>
          </p>
        </div>
      )}

      {showBookmarksOnly && bookmarkedSections.size === 0 && (
        <div className="text-center py-20">
          <svg className="w-16 h-16 mx-auto text-stone-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No bookmarks yet
          </h3>
          <p className="text-muted-foreground">
            Bookmark sections to quickly access them later
          </p>
        </div>
      )}

      {/* Chapters and Sections */}
      <div className="w-full space-y-6">
        {/* Remove duplicates, filter empty chapters, and map */}
        {Array.from(new Map(standard.chapters.map(ch => [ch.id, ch])).values())
          .filter(chapter => {
            // Only show chapters that have sections with content
            const sectionsWithContent = chapter.sections?.filter(section => 
              section?.content && section.content.length > 0 && 
              section.content.some(p => p?.text && p.text.trim() !== '' && p.text !== '�')
            );
            return sectionsWithContent && sectionsWithContent.length > 0;
          })
          .map((chapter, cardIndex) => {
          const filteredSections = filterSections(chapter).filter(section => 
            section?.content && section.content.length > 0 && 
            section.content.some(p => p?.text && p.text.trim() !== '' && p.text !== '�')
          );
          if ((searchQuery || showBookmarksOnly) && filteredSections.length === 0) return null;

          const isChapterExpanded = expandedChapters.has(chapter.id) || searchQuery || showBookmarksOnly;

          return (
            <div key={chapter.id} className="w-full space-y-4">
              {/* Chapter Header */}
              <button
                onClick={() => toggleChapter(chapter.id)}
                className="w-full text-left p-6 bg-gradient-to-r from-primary to-accent rounded-xl shadow-md hover:shadow-lg transition-all hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-xs text-primary-foreground/80 mb-1 flex items-center gap-2">
                      <span className="px-3 py-1 bg-primary-foreground/20 rounded-full font-bold">Card {cardIndex + 1}</span>
                      <span>•</span>
                      <span>Page {chapter.page}</span>
                      <span>•</span>
                      <span>{filteredSections.length} section{filteredSections.length !== 1 ? 's' : ''}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-primary-foreground mb-2">{chapter.title}</h2>
                    {chapter.description && (
                      <p className="text-primary-foreground/90 text-sm line-clamp-2">{chapter.description}</p>
                    )}
                  </div>
                  <motion.svg
                    animate={{ rotate: isChapterExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 text-white flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </div>
              </button>

              {/* Sections */}
              {isChapterExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full space-y-4 pl-0 md:pl-4"
                >
                  {filteredSections.length > 0 ? (
                    filteredSections.map((section) => (
                      <ContentCard
                        key={section.id}
                        section={section}
                        cardNumber={cardIndex + 1}
                        chapterTitle={chapter.title}
                        standardName={standard.shortName}
                        isBookmarked={bookmarkedSections.has(section.id)}
                        onBookmark={() => toggleBookmark(section.id)}
                        onCopyLink={() => copyDeepLink(section)}
                        isExpanded={expandedSections.has(section.id) || !!searchQuery}
                        searchQuery={searchQuery}
                      />
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No sections match your criteria</p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty State - Search */}
      {searchQuery && !showBookmarksOnly && standard.chapters.every(ch => filterSections(ch).length === 0) && (
        <div className="text-center py-20">
          <svg className="w-16 h-16 mx-auto text-stone-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No results found for &quot;{searchQuery}&quot;
          </h3>
          <p className="text-muted-foreground">
            Try searching with different keywords or check your spelling
          </p>
        </div>
      )}

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        type="success"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}

