import { useState, useEffect } from 'react';
interface UsePDFCacheResult {
  document: unknown | null;
  numPages: number;
  isLoading: boolean;
  isLoaded: boolean;
  error: string | null;
}

/**
 * Hook to get cached PDF data with loading states
 */
export function usePDFCache(bookId: string): UsePDFCacheResult {
  const [document, setDocument] = useState<unknown | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') {
      return;
    }

    let isMounted = true;

    const loadPDF = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Dynamically import pdfCache only on client side
        const { pdfCache } = await import('../pdfCache');

        // Check if already cached
        const metadata = pdfCache.getPDFMetadata(bookId);
        if (metadata?.isLoaded) {
          if (isMounted) {
            setNumPages(metadata.numPages);
            setIsLoaded(true);
            setIsLoading(false);
            
            // Get the actual document
            const doc = await pdfCache.getPDF(bookId);
            if (isMounted) {
              setDocument(doc);
            }
          }
          return;
        }

        // Load the PDF
        const doc = await pdfCache.getPDF(bookId);
        
        if (isMounted && doc) {
          setDocument(doc);
          setNumPages((doc as { numPages: number }).numPages);
          setIsLoaded(true);
          setIsLoading(false);
        } else if (isMounted) {
          setError('Failed to load PDF');
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          setIsLoading(false);
        }
      }
    };

    loadPDF();

    return () => {
      isMounted = false;
    };
  }, [bookId]);

  return {
    document,
    numPages,
    isLoading,
    isLoaded,
    error
  };
}

/**
 * Hook to get loading status for all PDFs
 */
export function usePDFLoadingStatus() {
  const [status, setStatus] = useState<Record<string, { isLoaded: boolean; numPages: number }>>({});

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') {
      return;
    }

    const updateStatus = async () => {
      try {
        const { pdfCache } = await import('../pdfCache');
        setStatus(pdfCache.getLoadingStatus());
      } catch (error) {
        console.error('Failed to get PDF loading status:', error);
      }
    };

    // Update immediately
    updateStatus();

    // Update every second to show progress
    const interval = setInterval(updateStatus, 1000);

    return () => clearInterval(interval);
  }, []);

  return status;
}
