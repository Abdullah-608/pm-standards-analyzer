'use client';

import { useState, useEffect } from 'react';
import { usePDFLoadingStatus } from '@/lib/hooks/usePDFCache';
import { books } from '@/lib/books';

export default function PDFLoadingStatus() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const status = usePDFLoadingStatus();
  
  // Don't render anything on server side
  if (!mounted) {
    return null;
  }
  
  const totalBooks = books.length;
  const loadedBooks = Object.values(status).filter(s => s.isLoaded).length;
  const allLoaded = loadedBooks === totalBooks;

  if (allLoaded) {
    return null; // Don't show anything when all PDFs are loaded
  }

  return (
    <div className="fixed top-4 right-4 bg-card border border-border rounded-lg p-3 shadow-lg z-50 max-w-sm">
      <div className="flex items-center gap-2 mb-2">
        <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full"></div>
        <span className="text-sm font-medium text-foreground">
          Loading PDFs in background
        </span>
      </div>
      
      <div className="w-full bg-secondary rounded-full h-2 mb-2">
        <div 
          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
          style={{ width: `${(loadedBooks / totalBooks) * 100}%` }}
        />
      </div>
      
      <div className="text-xs text-muted-foreground">
        {loadedBooks} of {totalBooks} PDFs loaded
      </div>
      
      <div className="mt-2 space-y-1">
        {books.map(book => {
          const bookStatus = status[book.id];
          return (
            <div key={book.id} className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground truncate">{book.title}</span>
              <span className={`px-2 py-1 rounded text-xs ${
                bookStatus?.isLoaded 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                  : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
              }`}>
                {bookStatus?.isLoaded ? 'Ready' : 'Loading...'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
