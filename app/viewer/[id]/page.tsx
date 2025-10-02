'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import TableOfContents from '@/components/TableOfContents';
import AIAssistant from '@/components/AIAssistant';
import { books } from '@/lib/books';
import { addToRecentlyViewed } from '@/lib/storage';
import { allStandards, type StandardMetadata } from '@/lib/standardsMetadata';
import Toast from '@/components/Toast';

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
  
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [matchingPages, setMatchingPages] = useState<number[]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [showTOC, setShowTOC] = useState(true);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [currentPageText, setCurrentPageText] = useState<string>('');
  const [bookmarks, setBookmarks] = useState<{page: number, title: string}[]>([]);
  const [showBookmarkMenu, setShowBookmarkMenu] = useState(false);
  const [currentSectionId, setCurrentSectionId] = useState('');
  const [viewMode, setViewMode] = useState<'pdf' | 'structured'>('pdf');
  const [structuredMatchCount, setStructuredMatchCount] = useState(0);
  const [structuredCurrentMatch, setStructuredCurrentMatch] = useState(0);

  // Load bookmarks from localStorage
  useEffect(() => {
    if (book) {
      const savedBookmarks = localStorage.getItem(`pdf-bookmarks-${book.id}`);
      if (savedBookmarks) {
        setBookmarks(JSON.parse(savedBookmarks));
      }
    }
  }, [book]);

  // Save bookmarks to localStorage
  useEffect(() => {
    if (book && bookmarks.length > 0) {
      localStorage.setItem(`pdf-bookmarks-${book.id}`, JSON.stringify(bookmarks));
    }
  }, [bookmarks, book]);

  // Extract current page text for AI assistant
  useEffect(() => {
    if (metadata) {
      // Use chapter title as context
      const chapter = metadata.chapters.find(ch => ch.page <= currentPage);
      if (chapter) {
        setCurrentPageText(`Currently viewing: ${chapter.title} (Page ${currentPage})`);
      }
    }
  }, [currentPage, metadata]);

  // Function to update URL with current state
  const updateURL = (page?: number, section?: string, view?: string) => {
    if (!book) return;
    
    const url = new URL(window.location.href);
    
    if (page) {
      url.searchParams.set('page', page.toString());
      url.searchParams.delete('section'); // Remove section when navigating by page
    }
    
    if (section) {
      url.searchParams.set('section', section);
      url.searchParams.delete('page'); // Remove page when navigating by section
    }
    
    if (view) {
      url.searchParams.set('view', view);
    }
    
    // Update URL without triggering a page reload
    window.history.replaceState({}, '', url.toString());
  };

  // Wrapper functions that update both state and URL
  const handlePageChange = useCallback((page: number) => {
    console.log('🔄 handlePageChange called with page:', page);
    setCurrentPage(page);
    updateURL(page);
  }, [book]);

  // Add bookmark
  const addBookmark = useCallback(() => {
    const chapter = metadata?.chapters.find(ch => ch.page <= currentPage);
    const title = chapter ? chapter.title : `Page ${currentPage}`;
    
    if (bookmarks.some(b => b.page === currentPage)) {
      setToastMessage('Page already bookmarked');
      setShowToast(true);
      return;
    }

    setBookmarks(prev => [...prev, { page: currentPage, title }].sort((a, b) => a.page - b.page));
    setToastMessage('Bookmark added!');
    setShowToast(true);
  }, [currentPage, metadata, bookmarks]);

  // Remove bookmark
  const removeBookmark = useCallback((page: number) => {
    setBookmarks(prev => prev.filter(b => b.page !== page));
    setToastMessage('Bookmark removed');
    setShowToast(true);
  }, []);

  // Navigate to bookmark
  const goToBookmark = useCallback((page: number) => {
    handlePageChange(page);
    setShowBookmarkMenu(false);
  }, [handlePageChange]);

  // Close bookmark menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (showBookmarkMenu && !target.closest('.bookmark-dropdown')) {
        setShowBookmarkMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showBookmarkMenu]);

  const handleSectionChange = useCallback((sectionId: string, page: number) => {
    console.log('🔄 handleSectionChange called with section:', sectionId, 'page:', page);
    setCurrentSectionId(sectionId);
    setCurrentPage(page);
    updateURL(page, sectionId);
  }, [book]);


  // Handle initial URL parameters on client side only
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get('page');
    const viewParam = params.get('view');
    
    console.log('🚀 Client-side URL params:', { pageParam, viewParam });
    
    // Set initial view mode from URL
    if (viewParam === 'structured' || viewParam === 'pdf') {
      console.log('🚀 Setting initial viewMode from URL:', viewParam);
      setViewMode(viewParam);
    }
    
    // Set initial page from URL
    if (pageParam) {
      const pageNum = parseInt(pageParam);
      if (!isNaN(pageNum) && pageNum > 0) {
        console.log('🚀 Setting initial page from URL:', pageNum);
        setCurrentPage(pageNum);
      }
    }
  }, []); // Empty dependency array - run only once on mount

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

    // Handle deep linking - check URL parameters for section/page/view
    const section = searchParams.get('section');
    const page = searchParams.get('page');
    const view = searchParams.get('view');
    
    console.log('🔗 Deep linking - URL params:', { section, page, view, foundMetadata: !!foundMetadata });
    
    // Set view mode if specified in URL
    if (view === 'structured' || view === 'pdf') {
      console.log('📖 Setting view mode to:', view);
      setViewMode(view);
    }
    
    if (section && foundMetadata) {
      console.log('🔍 Looking for section:', section);
      // Find the section in metadata and navigate to its page
      for (const chapter of foundMetadata.chapters) {
        const foundSection = chapter.sections.find(s => s.id === section);
        if (foundSection) {
          console.log('✅ Found section, navigating to page:', foundSection.page);
          handleSectionChange(section, foundSection.page);
          break;
        }
      }
    } else if (page) {
      const pageNum = parseInt(page);
      console.log('📄 Parsing page number:', pageNum);
      if (!isNaN(pageNum) && pageNum > 0) {
        console.log('✅ Setting page to:', pageNum);
        handlePageChange(pageNum);
      }
    }
  }, [params.id, router, searchParams, handlePageChange, handleSectionChange]);

  // Separate useEffect to handle URL parameter changes
  useEffect(() => {
    if (!book || !metadata) return;
    
    const section = searchParams.get('section');
    const page = searchParams.get('page');
    const view = searchParams.get('view');
    
    // Set view mode if specified in URL
    if (view === 'structured' || view === 'pdf') {
      setViewMode(view);
    }
    
    if (section) {
      // Find the section in metadata and navigate to its page
      for (const chapter of metadata.chapters) {
        const foundSection = chapter.sections.find(s => s.id === section);
        if (foundSection) {
          handleSectionChange(section, foundSection.page);
          return; // Exit early when section is found
        }
      }
    } else if (page) {
      const pageNum = parseInt(page);
      if (!isNaN(pageNum) && pageNum > 0) {
        handlePageChange(pageNum);
        setCurrentSectionId(''); // Clear section when navigating by page
      }
    }
  }, [searchParams, book, metadata, handlePageChange, handleSectionChange]);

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
    handlePageChange(matchingPages[nextIndex]);
  };

  const goToPrevMatch = () => {
    if (matchingPages.length === 0) return;
    const prevIndex = currentMatchIndex === 0 ? matchingPages.length - 1 : currentMatchIndex - 1;
    setCurrentMatchIndex(prevIndex);
    handlePageChange(matchingPages[prevIndex]);
  };

  const handleTOCNavigate = (page: number, sectionId: string) => {
    handleSectionChange(sectionId, page);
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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading standard...</p>
        </div>
      </div>
    );
  }

  const pdfPath = `/books/${encodeURIComponent(book.filename)}`;

  return (
    <div className="min-h-screen bg-background flex flex-col h-screen">
      {/* Top Toolbar */}
      <div className="bg-card border-b border-border px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap flex-1">
            {/* Book Title */}
            <h1 className="font-bold text-lg text-foreground">
              {book.title}
            </h1>

            {/* TOC Toggle (Mobile) */}
            <button
              onClick={() => setShowTOC(!showTOC)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors text-foreground"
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
                  className="px-4 py-2 pl-10 pr-4 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-primary w-64"
                  autoComplete="off"
                />
                <svg className="w-5 h-5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {activeSearch && (
                <>
                  <div className="flex items-center gap-2 bg-secondary px-3 py-2 rounded-lg border border-primary/30">
                    {isSearching ? (
                      <span className="text-sm text-foreground font-medium">
                        Searching...
                      </span>
                    ) : viewMode === 'pdf' && matchingPages.length > 0 ? (
                      <>
                        <span className="text-sm text-foreground font-medium">
                          Page {currentMatchIndex + 1} of {matchingPages.length}
                        </span>
                        <div className="flex items-center gap-1 ml-2 border-l border-primary/50 pl-2">
                          <button
                            type="button"
                            onClick={goToPrevMatch}
                            className="p-1.5 hover:bg-primary/20 rounded transition-colors"
                            title="Previous match"
                          >
                            <svg className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={goToNextMatch}
                            className="p-1.5 hover:bg-primary/20 rounded transition-colors"
                            title="Next match"
                          >
                            <svg className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        </div>
                      </>
                    ) : viewMode === 'structured' && structuredMatchCount > 0 ? (
                      <>
                        <span className="text-sm text-foreground font-medium">
                          Result {structuredCurrentMatch + 1} of {structuredMatchCount}
                        </span>
                        <div className="flex items-center gap-1 ml-2 border-l border-primary/50 pl-2">
                          <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('structuredPrevMatch'))}
                            className="p-1.5 hover:bg-primary/20 rounded transition-colors"
                            title="Previous match"
                          >
                            <svg className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('structuredNextMatch'))}
                            className="p-1.5 hover:bg-primary/20 rounded transition-colors"
                            title="Next match"
                          >
                            <svg className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        </div>
                      </>
                    ) : (
                      <span className="text-sm text-foreground font-medium">
                        No matches found
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="px-3 py-2 bg-secondary text-foreground hover:bg-primary/20 rounded-lg transition-colors text-sm font-medium"
                  >
                    Clear
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Bookmarks Dropdown */}
            <div className="relative bookmark-dropdown">
              <button
                onClick={() => setShowBookmarkMenu(!showBookmarkMenu)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/80 transition-colors font-medium flex items-center gap-2"
                title="Bookmarks"
              >
                <svg className="w-4 h-4" fill={bookmarks.some(b => b.page === currentPage) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                <span className="hidden sm:inline">Bookmarks</span>
                {bookmarks.length > 0 && (
                  <span className="bg-accent text-primary-foreground text-xs px-2 py-0.5 rounded-full font-bold">
                    {bookmarks.length}
                  </span>
                )}
              </button>

              {/* Bookmark Dropdown */}
              {showBookmarkMenu && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-card border-2 border-border rounded-xl shadow-2xl z-50 max-h-96 overflow-hidden flex flex-col">
                  {/* Dropdown Header */}
                  <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                      <span className="font-bold">My Bookmarks</span>
                    </div>
                    <button
                      onClick={() => setShowBookmarkMenu(false)}
                      className="p-1 hover:bg-primary-foreground/20 rounded transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Add Current Page Button */}
                  <div className="p-3 border-b border-border">
                    <button
                      onClick={addBookmark}
                      className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/80 transition-colors font-medium flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Page {currentPage}
                    </button>
                  </div>

                  {/* Bookmarks List */}
                  <div className="flex-1 overflow-y-auto">
                    {bookmarks.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                        <p className="text-sm">No bookmarks yet</p>
                        <p className="text-xs mt-1">Click "Add Page" to bookmark</p>
                      </div>
                    ) : (
                      <div className="p-2">
                        {bookmarks.map((bookmark, idx) => (
                          <div
                            key={idx}
                            className={`flex items-center justify-between p-3 rounded-lg mb-2 transition-colors ${
                              bookmark.page === currentPage
                                ? 'bg-primary/10 border border-primary/30'
                                : 'hover:bg-secondary'
                            }`}
                          >
                            <button
                              onClick={() => goToBookmark(bookmark.page)}
                              className="flex-1 text-left flex items-center gap-3"
                            >
                              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold text-sm">
                                {bookmark.page}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-foreground line-clamp-1">
                                  {bookmark.title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Page {bookmark.page}
                                </p>
                              </div>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeBookmark(bookmark.page);
                              }}
                              className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 rounded transition-colors"
                              title="Remove bookmark"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={copyDeepLink}
              className="px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-primary/20 transition-colors font-medium flex items-center gap-2"
              title="Copy link to this page"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              <span className="hidden sm:inline">Copy Link</span>
            </button>

            <button
              onClick={() => router.push('/library')}
              className="px-4 py-2 bg-accent text-primary-foreground rounded-lg hover:bg-accent/80 transition-colors font-medium flex items-center gap-2"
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
        {/* PDF View with TOC */}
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
              <PDFViewer 
                pdfUrl={pdfPath} 
                searchText={activeSearch}
                currentPage={currentPage}
                onPageChange={handlePageChange}
                onLoadComplete={() => {}}
                onSearchComplete={(pages) => {
                  setMatchingPages(pages);
                  setIsSearching(false);
                  if (pages.length > 0) {
                    handlePageChange(pages[0]);
                    setCurrentMatchIndex(0);
                  }
                }}
              />
            </div>
        </div>
      </div>

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        type="success"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />

      {/* AI Assistant */}
      <AIAssistant
        currentPageText={currentPageText}
        currentPageNumber={currentPage}
        bookTitle={book?.title}
      />
    </div>
  );
}