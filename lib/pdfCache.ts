import { pdfjs } from 'react-pdf';
import { books } from './books';

// Configure PDF.js worker - only on client side
if (typeof window !== 'undefined') {
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
}

interface CachedPDF {
  document: unknown; // Using unknown due to type conflicts between react-pdf and pdfjs-dist versions
  numPages: number;
  loadingPromise: Promise<unknown>;
  isLoaded: boolean;
}

class PDFCacheService {
  private cache = new Map<string, CachedPDF>();
  private preloadPromises = new Map<string, Promise<unknown>>();

  constructor() {
    // Only start preloading on client side
    if (typeof window !== 'undefined') {
      this.preloadAllPDFs();
    }
  }

  /**
   * Get PDF document from cache or load it if not cached
   */
  async getPDF(bookId: string): Promise<unknown | null> {
    const book = books.find(b => b.id === bookId);
    if (!book) {
      return null;
    }

    const pdfUrl = `/books/${book.filename}`;
    
    // Check if already cached and loaded
    if (this.cache.has(pdfUrl) && this.cache.get(pdfUrl)?.isLoaded) {
      return this.cache.get(pdfUrl)!.document;
    }

    // Check if already loading
    if (this.preloadPromises.has(pdfUrl)) {
      return this.preloadPromises.get(pdfUrl)!;
    }

    // Start loading
    const loadingPromise = this.loadPDF(pdfUrl);
    this.preloadPromises.set(pdfUrl, loadingPromise);
    
    try {
      const document = await loadingPromise;
      this.preloadPromises.delete(pdfUrl);
      return document;
    } catch {
      this.preloadPromises.delete(pdfUrl);
      return null;
    }
  }

  /**
   * Get PDF metadata (number of pages) from cache
   */
  getPDFMetadata(bookId: string): { numPages: number; isLoaded: boolean } | null {
    const book = books.find(b => b.id === bookId);
    if (!book) return null;

    const pdfUrl = `/books/${book.filename}`;
    const cached = this.cache.get(pdfUrl);
    
    if (cached) {
      return {
        numPages: cached.numPages,
        isLoaded: cached.isLoaded
      };
    }
    
    return null;
  }

  /**
   * Check if PDF is already loaded in cache
   */
  isPDFLoaded(bookId: string): boolean {
    const book = books.find(b => b.id === bookId);
    if (!book) return false;

    const pdfUrl = `/books/${book.filename}`;
    return this.cache.has(pdfUrl) && this.cache.get(pdfUrl)?.isLoaded === true;
  }

  /**
   * Load a single PDF and cache it
   */
  private async loadPDF(pdfUrl: string): Promise<unknown> {
    const loadingPromise = pdfjs.getDocument({
      url: pdfUrl,
      cMapUrl: 'https://unpkg.com/pdfjs-dist@5.3.93/cmaps/',
      cMapPacked: true,
      standardFontDataUrl: 'https://unpkg.com/pdfjs-dist@5.3.93/standard_fonts/',
      disableAutoFetch: false,
      disableStream: false,
      disableRange: false,
    }).promise;

    const document = await loadingPromise;
    const numPages = document.numPages;

    // Cache the document
    this.cache.set(pdfUrl, {
      document,
      numPages,
      loadingPromise,
      isLoaded: true
    });

    return document;
  }

  /**
   * Preload all PDFs in the background
   */
  private async preloadAllPDFs(): Promise<void> {
    const preloadPromises = books.map(async (book) => {
      const pdfUrl = `/books/${book.filename}`;
      
      // Don't reload if already cached
      if (this.cache.has(pdfUrl)) {
        return;
      }

      try {
        // Create a placeholder in cache
        this.cache.set(pdfUrl, {
          document: null,
          numPages: 0,
          loadingPromise: Promise.resolve(null),
          isLoaded: false
        });

        await this.loadPDF(pdfUrl);
      } catch {
        // Remove failed entry from cache
        this.cache.delete(pdfUrl);
      }
    });

    // Wait for all PDFs to load (don't block the UI)
    Promise.allSettled(preloadPromises);
  }

  /**
   * Get loading status for all PDFs
   */
  getLoadingStatus(): Record<string, { isLoaded: boolean; numPages: number }> {
    const status: Record<string, { isLoaded: boolean; numPages: number }> = {};
    
    books.forEach(book => {
      const pdfUrl = `/books/${book.filename}`;
      const cached = this.cache.get(pdfUrl);
      
      status[book.id] = {
        isLoaded: cached?.isLoaded || false,
        numPages: cached?.numPages || 0
      };
    });
    
    return status;
  }

  /**
   * Clear cache (useful for testing or memory management)
   */
  clearCache(): void {
    this.cache.clear();
    this.preloadPromises.clear();
  }
}

// Create singleton instance
export const pdfCache = new PDFCacheService();

// Export the class for testing
export { PDFCacheService };
