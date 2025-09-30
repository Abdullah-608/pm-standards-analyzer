'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import TableOfContents from '@/components/TableOfContents';
import { books } from '@/lib/books';
import { addToRecentlyViewed } from '@/lib/storage';
import { allStandards, type StandardMetadata } from '@/lib/standardsMetadata';
// StructuredStandard type imported from useStandard hook
import StructuredContentViewer from '@/components/StructuredContentViewer';
import Toast from '@/components/Toast';
import { useStandard } from '@/lib/hooks/useStandardsData';

// Dynamically import PDFViewer to avoid SSR issues
const PDFViewer = dynamic(() => import('@/components/PDFViewer'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="animate-spin w-12 h-12 border-4 border-stone-600 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-stone-600 dark:text-stone-300">Loading PDF viewer...</p>
      </div>
    </div>
  ),
});

export default function ViewerPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [book, setBook] = useState<typeof books[0] | null>(null);
  const [metadata, setMetadata] = useState<StandardMetadata | null>(null);
  
  // Use TanStack Query for structured content
  const standardId = book?.category.toLowerCase() || '';
  const { data: structuredContent } = useStandard(standardId);
  const [viewMode, setViewMode] = useState<'structured' | 'pdf'>('structured');
  const [pdfLoaded, setPdfLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [matchingPages, setMatchingPages] = useState<number[]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [showTOC, setShowTOC] = useState(true);
  const [currentSectionId, setCurrentSectionId] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [structuredMatchCount, setStructuredMatchCount] = useState(0);
  const [structuredCurrentMatch, setStructuredCurrentMatch] = useState(0);

  useEffect(() => {
    const foundBook = books.find(b => b.id === params.id);
    if (!foundBook) {
      router.push('/library');
      return;
    }

    setBook(foundBook);
    addToRecentlyViewed(foundBook.id);

    // Find metadata
    const foundMetadata = allStandards.find(s => s.id === foundBook.category.toLowerCase());
    if (foundMetadata) {
      setMetadata(foundMetadata);
    }

    // Structured content is now loaded via TanStack Query hook

    // Handle deep linking - check URL parameters for section/page
    const section = searchParams.get('section');
    const page = searchParams.get('page');
    
    if (section && foundMetadata) {
      // Find the section in metadata and navigate to its page
      for (const chapter of foundMetadata.chapters) {
        const foundSection = chapter.sections.find(s => s.id === section);
        if (foundSection) {
          setCurrentPage(foundSection.page);
          setCurrentSectionId(section);
          break;
        }
      }
    } else if (page) {
      setCurrentPage(parseInt(page));
    }
  }, [params.id, router, searchParams]);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const query = searchInput.trim();
    if (query) {
      setIsSearching(true);
      setActiveSearch(query);
      
      // For structured view, immediately stop searching (filtering happens in viewer)
      if (viewMode === 'structured') {
        setIsSearching(false);
        console.log('🔍 Searching for:', query);
      }
    }
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setActiveSearch('');
    setMatchingPages([]);
    setCurrentMatchIndex(0);
  };

  const goToNextMatch = () => {
    if (matchingPages.length === 0) return;
    const nextIndex = (currentMatchIndex + 1) % matchingPages.length;
    setCurrentMatchIndex(nextIndex);
    setCurrentPage(matchingPages[nextIndex]);
  };

  const goToPrevMatch = () => {
    if (matchingPages.length === 0) return;
    const prevIndex = currentMatchIndex === 0 ? matchingPages.length - 1 : currentMatchIndex - 1;
    setCurrentMatchIndex(prevIndex);
    setCurrentPage(matchingPages[prevIndex]);
  };

  const handleTOCNavigate = (page: number, sectionId: string) => {
    setCurrentPage(page);
    setCurrentSectionId(sectionId);
    
    // Update URL with deep link
    const url = new URL(window.location.href);
    url.searchParams.set('page', page.toString());
    url.searchParams.set('section', sectionId);
    window.history.pushState({}, '', url);
  };

  const copyDeepLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', currentPage.toString());
    if (currentSectionId) {
      url.searchParams.set('section', currentSectionId);
    }
    navigator.clipboard.writeText(url.toString());
    
    setToastMessage('Deep link copied to clipboard!');
    setShowToast(true);
  };

  if (!book) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-stone-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-stone-600 dark:text-stone-300">Loading standard...</p>
        </div>
      </div>
    );
  }

  const pdfPath = `/books/${encodeURIComponent(book.filename)}`;

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900 flex flex-col h-screen">
      {/* Top Toolbar */}
      <div className="bg-stone-100 dark:bg-stone-800 border-b border-stone-300 dark:border-stone-700 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap flex-1">
            {/* Book Title */}
            <h1 className="font-bold text-lg text-stone-800 dark:text-stone-100">
              {book.title}
            </h1>

            {/* TOC Toggle (Mobile) */}
            <button
              onClick={() => setShowTOC(!showTOC)}
              className="md:hidden p-2 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-lg transition-colors"
              title="Toggle Table of Contents"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </button>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search in standard..."
                  className="px-4 py-2 pl-10 pr-4 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-800 dark:text-stone-100 focus:ring-2 focus:ring-stone-600 w-64"
                  autoComplete="off"
                />
                <svg className="w-5 h-5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {activeSearch && (
                <>
                  <div className="flex items-center gap-2 bg-amber-100 dark:bg-stone-700 px-3 py-2 rounded-lg border border-amber-200 dark:border-stone-600">
                    {isSearching ? (
                      <span className="text-sm text-stone-700 dark:text-stone-300 font-medium">
                        Searching...
                      </span>
                    ) : viewMode === 'pdf' && matchingPages.length > 0 ? (
                      <>
                        <span className="text-sm text-stone-700 dark:text-stone-300 font-medium">
                          Page {currentMatchIndex + 1} of {matchingPages.length}
                        </span>
                        <div className="flex items-center gap-1 ml-2 border-l border-stone-400 dark:border-stone-500 pl-2">
                          <button
                            type="button"
                            onClick={goToPrevMatch}
                            className="p-1.5 hover:bg-amber-200 dark:hover:bg-stone-600 rounded transition-colors"
                            title="Previous match"
                          >
                            <svg className="w-4 h-4 text-stone-700 dark:text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={goToNextMatch}
                            className="p-1.5 hover:bg-amber-200 dark:hover:bg-stone-600 rounded transition-colors"
                            title="Next match"
                          >
                            <svg className="w-4 h-4 text-stone-700 dark:text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        </div>
                      </>
                    ) : viewMode === 'structured' && structuredMatchCount > 0 ? (
                      <>
                        <span className="text-sm text-stone-700 dark:text-stone-300 font-medium">
                          Result {structuredCurrentMatch + 1} of {structuredMatchCount}
                        </span>
                        <div className="flex items-center gap-1 ml-2 border-l border-stone-400 dark:border-stone-500 pl-2">
                          <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('structuredPrevMatch'))}
                            className="p-1.5 hover:bg-amber-200 dark:hover:bg-stone-600 rounded transition-colors"
                            title="Previous match"
                          >
                            <svg className="w-4 h-4 text-stone-700 dark:text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('structuredNextMatch'))}
                            className="p-1.5 hover:bg-amber-200 dark:hover:bg-stone-600 rounded transition-colors"
                            title="Next match"
                          >
                            <svg className="w-4 h-4 text-stone-700 dark:text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        </div>
                      </>
                    ) : (
                      <span className="text-sm text-stone-700 dark:text-stone-300 font-medium">
                        No matches found
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="px-3 py-2 bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-600 rounded-lg transition-colors text-sm font-medium"
                  >
                    Clear
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-stone-200 dark:bg-stone-700 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('structured')}
                className={`px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${
                  viewMode === 'structured'
                    ? 'bg-stone-600 text-white'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-600'
                }`}
                title="Structured content view - Fast loading"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="hidden md:inline">Structured</span>
                {viewMode === 'structured' && (
                  <span className="ml-1 px-1.5 py-0.5 bg-green-500 text-white text-xs rounded">Fast</span>
                )}
              </button>
              <button
                onClick={() => {
                  setViewMode('pdf');
                  setPdfLoaded(true); // Only load PDF when user clicks
                }}
                className={`px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${
                  viewMode === 'pdf'
                    ? 'bg-stone-600 text-white'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-600'
                }`}
                title="PDF view - May take time to load"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span className="hidden md:inline">PDF</span>
                {!pdfLoaded && viewMode !== 'pdf' && (
                  <span className="ml-1 px-1.5 py-0.5 bg-amber-500 text-white text-xs rounded">Slow</span>
                )}
              </button>
            </div>

            {viewMode === 'pdf' && (
              <button
                onClick={copyDeepLink}
                className="px-4 py-2 bg-stone-600 text-stone-50 rounded-lg hover:bg-stone-700 transition-colors font-medium flex items-center gap-2"
                title="Copy link to this section"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                <span className="hidden sm:inline">Copy Link</span>
              </button>
            )}

            <button
              onClick={() => router.push('/library')}
              className="px-4 py-2 bg-stone-700 text-stone-50 rounded-lg hover:bg-stone-800 transition-colors font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 80px)' }}>
        {viewMode === 'structured' && structuredContent ? (
          /* Structured Content View */
          <StructuredContentViewer
            standard={structuredContent}
            searchQuery={activeSearch}
            initialSectionId={currentSectionId}
            onMatchCountChange={(count, current) => {
              setStructuredMatchCount(count);
              setStructuredCurrentMatch(current);
            }}
          />
        ) : (
          /* PDF View with TOC */
          <div className="flex w-full h-full overflow-hidden">
            {/* Table of Contents - Left Sidebar */}
            {metadata && (
              <div className={`${showTOC ? 'w-80' : 'w-0'} md:w-80 flex-shrink-0 transition-all duration-300 overflow-hidden h-full`}>
                <TableOfContents
                  chapters={metadata.chapters}
                  currentPage={currentPage}
                  onNavigate={handleTOCNavigate}
                  onClose={() => setShowTOC(false)}
                />
              </div>
            )}

            {/* PDF Viewer - Main Content */}
            <div className="flex-1 h-full overflow-hidden">
              {pdfLoaded ? (
                <PDFViewer 
                  pdfUrl={pdfPath} 
                  searchText={activeSearch}
                  currentPage={currentPage}
                  onPageChange={setCurrentPage}
                  onLoadComplete={() => {}}
                  onSearchComplete={(pages) => {
                    setMatchingPages(pages);
                    setIsSearching(false);
                    if (pages.length > 0) {
                      setCurrentPage(pages[0]);
                      setCurrentMatchIndex(0);
                    }
                  }}
                />
              ) : (
                <div className="flex items-center justify-center h-full bg-stone-100 dark:bg-stone-900">
                  <div className="text-center max-w-md p-8">
                    <svg className="w-20 h-20 text-stone-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100 mb-2">
                      PDF Not Loaded Yet
                    </h3>
                    <p className="text-stone-600 dark:text-stone-400 mb-6">
                      Switch to Structured view for instant access, or click PDF button again to load the PDF viewer.
                    </p>
                    <button
                      onClick={() => setPdfLoaded(true)}
                      className="px-6 py-3 bg-stone-600 text-white rounded-lg hover:bg-stone-700 transition-colors font-medium"
                    >
                      Load PDF Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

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