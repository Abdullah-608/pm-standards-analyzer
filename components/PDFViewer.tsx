'use client';

import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure PDF.js worker - using local file
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

// Static document options - defined outside component to prevent unnecessary rerenders
const documentOptions = {
  cMapUrl: 'https://unpkg.com/pdfjs-dist@5.3.93/cmaps/',
  cMapPacked: true,
  standardFontDataUrl: 'https://unpkg.com/pdfjs-dist@5.3.93/standard_fonts/',
  disableAutoFetch: false, // Allow progressive loading
  disableStream: false, // Enable streaming for large files
  disableRange: false, // Enable range requests for chunked loading
};

interface PDFViewerProps {
  pdfUrl: string;
  searchText: string;
  onNavigateNext?: () => void;
  onNavigatePrev?: () => void;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  onLoadComplete?: (numPages: number) => void;
  onSearchComplete?: (matchingPages: number[]) => void;
}

export default function PDFViewer({ 
  pdfUrl, 
  searchText,
  currentPage = 1,
  onPageChange,
  onLoadComplete,
  onSearchComplete
}: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [scale, setScale] = useState<number>(0.5); // Default 50% zoom for faster loading
  const [pdfDocument, setPdfDocument] = useState<PDFDocumentProxy | null>(null);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [, setIsLoading] = useState(true);
  const [abortController, setAbortController] = useState<AbortController>(() => new AbortController());

  // Cleanup on unmount - stop loading PDF and cancel any ongoing operations
  useEffect(() => {
    return () => {
      // Cancel any ongoing operations
      abortController.abort();
      
      // Cleanup PDF document
      if (pdfDocument) {
        try {
          pdfDocument.cleanup();
          pdfDocument.destroy();
        } catch (error) {
          // Ignore cleanup errors
          console.warn('PDF cleanup warning:', error);
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pdfDocument]);

  // Reset states when pdfUrl changes (switching books)
  useEffect(() => {
    setIsLoading(true);
    setLoadProgress(0);
    setNumPages(0);
    setPdfDocument(null);
    
    // Create new abort controller for new PDF
    const newAbortController = new AbortController();
    setAbortController(newAbortController);
    
    // Cleanup function to cancel operations when pdfUrl changes or component unmounts
    return () => {
      newAbortController.abort();
    };
  }, [pdfUrl]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setIsLoading(false);
    setLoadProgress(100);
    if (onLoadComplete) {
      onLoadComplete(numPages);
    }
  }

  async function onDocumentLoad(pdf: PDFDocumentProxy) {
    setPdfDocument(pdf);
  }

  // Download PDF handler
  const handleDownloadPDF = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = pdfUrl.split('/').pop() || 'document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Search all pages when searchText changes
  async function searchPDF(searchTerm: string) {
    if (!pdfDocument || !searchTerm || !onSearchComplete) return;
    
    console.log('🔍 Starting search for:', searchTerm, 'across', numPages, 'pages');
    const matchingPages: number[] = [];
    const normalizedSearch = searchTerm.toLowerCase();

    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      try {
        // Check if operation was aborted
        if (abortController.signal.aborted) {
          console.log('⚠️ Search aborted at page', pageNum);
          return;
        }

        const page = await pdfDocument.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item) => (item as {str: string}).str)
          .join(' ')
          .toLowerCase();

        if (pageText.includes(normalizedSearch)) {
          matchingPages.push(pageNum);
          console.log('✅ Match found on page', pageNum);
        }
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          // Operation was cancelled, exit gracefully
          console.log('⚠️ Search cancelled');
          return;
        }
        console.error(`Error searching page ${pageNum}:`, error);
      }
    }

    // Only complete if not aborted
    if (!abortController.signal.aborted) {
      console.log('✅ Search complete! Found', matchingPages.length, 'matching pages:', matchingPages);
      onSearchComplete(matchingPages);
    }
  }

  // Trigger search when searchText changes
  useEffect(() => {
    if (searchText && pdfDocument && numPages > 0) {
      searchPDF(searchText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, pdfDocument, numPages]);

  const handleItemClick = ({ pageNumber }: { pageNumber: string | number }) => {
    const page = typeof pageNumber === 'string' ? parseInt(pageNumber) : pageNumber;
    if (onPageChange) {
      onPageChange(page);
    }
  };

  const goToPreviousPage = () => {
    const newPage = Math.max(1, currentPage - 1);
    if (onPageChange) onPageChange(newPage);
  };

  const goToNextPage = () => {
    const newPage = Math.min(numPages, currentPage + 1);
    if (onPageChange) onPageChange(newPage);
  };

  const zoomIn = () => {
    setScale(prev => Math.min(2.0, prev + 0.1));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(0.3, prev - 0.1));
  };

  // Simplified text renderer for search highlighting
  const customTextRenderer = (textItem: { str: string }) => {
    if (!searchText) return textItem.str;
    
    const text = textItem.str;
    const searchLower = searchText.toLowerCase();
    const textLower = text.toLowerCase();
    
    if (!textLower.includes(searchLower)) return text;
    
    // Simple highlighting - avoid complex regex
    const index = textLower.indexOf(searchLower);
    if (index === -1) return text;
    
    const before = text.substring(0, index);
    const match = text.substring(index, index + searchText.length);
    const after = text.substring(index + searchText.length);
    
    return `${before}<mark style="background-color: #fef08a; padding: 2px; border-radius: 2px;">${match}</mark>${after}`;
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Simple Page Navigation */}
      <div className="bg-card px-4 py-3 border-b border-border flex items-center justify-center gap-4 flex-shrink-0">
        <button
          onClick={goToPreviousPage}
          disabled={currentPage <= 1}
          className="p-2 hover:bg-secondary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-foreground"
          title="Previous page"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="flex items-center gap-2 bg-background px-3 py-2 rounded-lg border border-border">
          <span className="text-sm text-foreground">Page</span>
          <input
            type="number"
            min="1"
            max={numPages}
            value={currentPage}
            onChange={(e) => {
              const page = parseInt(e.target.value) || 1;
              if (onPageChange) {
                onPageChange(Math.max(1, Math.min(numPages, page)));
              }
            }}
            className="w-16 text-center bg-transparent border-none text-sm text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-primary rounded px-1"
          />
          <span className="text-sm text-muted-foreground">of {numPages}</span>
        </div>
        
        <button
          onClick={goToNextPage}
          disabled={currentPage >= numPages}
          className="p-2 hover:bg-secondary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-foreground"
          title="Next page"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="h-6 w-px bg-border"></div>

        {/* Zoom controls */}
        <button
          onClick={zoomOut}
          className="p-2 hover:bg-secondary rounded-lg transition-colors text-foreground"
          title="Zoom out"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7h4" />
          </svg>
        </button>
        <span className="text-sm text-foreground font-medium">
          {Math.round(scale * 100)}%
        </span>
        <button
          onClick={zoomIn}
          className="p-2 hover:bg-secondary rounded-lg transition-colors text-foreground"
          title="Zoom in"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
          </svg>
        </button>

        <div className="h-6 w-px bg-border ml-2"></div>

        {/* Download PDF button */}
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg transition-colors text-sm font-medium ml-2"
          title="Download PDF"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download
        </button>
      </div>

      {/* PDF Document - Single Page */}
      <div className="flex-1 overflow-y-auto overflow-x-auto bg-background p-4" style={{ height: 'calc(100vh - 250px)' }}>
        <div className="flex justify-center min-h-full">
        <Document
          file={pdfUrl}
          onLoadSuccess={(pdf) => {
            onDocumentLoadSuccess(pdf);
            // @ts-expect-error - Type conflict between react-pdf and pdfjs-dist versions
            onDocumentLoad(pdf);
            setLoadProgress(100);
          }}
          onLoadProgress={({ loaded, total }) => {
            const percent = Math.round((loaded / total) * 100);
            setLoadProgress(percent);
          }}
          onItemClick={handleItemClick}
          options={documentOptions}
          loading={
            <div className="text-center py-20">
              <div className="animate-spin w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-foreground font-semibold text-lg mb-2">
                Loading PDF... {loadProgress > 0 && `${loadProgress}%`}
              </p>
              <div className="w-64 h-2 bg-secondary rounded-full mx-auto overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Large files may take a minute. Please wait...
              </p>
            </div>
          }
          error={
            <div className="text-center py-20 bg-card p-8 rounded-lg shadow-lg">
              <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-600 mb-2 font-semibold">Failed to load PDF</p>
              <p className="text-muted-foreground text-sm">Please refresh the page or try another book</p>
            </div>
          }
        >
          <Page
            pageNumber={currentPage}
            scale={scale}
            renderTextLayer={true}
            renderAnnotationLayer={true}
            renderMode="canvas"
            customTextRenderer={searchText ? customTextRenderer : undefined}
            className="shadow-2xl max-w-full"
            width={Math.min(window.innerWidth * 0.9, 1200)}
            onRenderSuccess={() => {
              // Text layer rendered successfully
            }}
            onRenderError={(error) => {
              // Suppress text layer cancellation errors
              if (error.message && error.message.includes('TextLayer task cancelled')) {
                console.warn('TextLayer task cancelled - this is normal when navigating quickly');
                return;
              }
              console.error('Page render error:', error);
            }}
            loading={
              <div className="flex items-center justify-center py-10">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
                <p className="ml-3 text-sm text-muted-foreground">Rendering page {currentPage}...</p>
              </div>
            }
          />
        </Document>
        </div>
      </div>
    </div>
  );
}