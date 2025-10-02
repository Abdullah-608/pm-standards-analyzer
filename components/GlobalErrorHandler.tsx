'use client';

import { useEffect } from 'react';

export default function GlobalErrorHandler() {
  useEffect(() => {
    // Suppress PDF.js TextLayer cancellation warnings
    const originalConsoleWarn = console.warn;
    console.warn = (...args) => {
      const message = args.join(' ');
      if (message.includes('TextLayer task cancelled') || 
          message.includes('AbortException')) {
        // Suppress these specific warnings as they're normal during navigation
        return;
      }
      originalConsoleWarn.apply(console, args);
    };

    // Also suppress uncaught promise rejections for PDF.js
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (event.reason && 
          (event.reason.message?.includes('TextLayer task cancelled') ||
           event.reason.name === 'AbortError')) {
        event.preventDefault();
        console.warn('Suppressed PDF.js cancellation error:', event.reason.message);
      }
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    // Cleanup
    return () => {
      console.warn = originalConsoleWarn;
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  return null;
}
