'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AuthNav from '@/components/auth/AuthNav';
import BookCard from '@/components/BookCard';
import { books } from '@/lib/books';
import { getUserData, markAsReturningUser } from '@/lib/storage';

interface UserData {
  bookmarks?: string[];
  recentlyViewed?: string[];
}

export default function LibraryPage() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Check if this is the first visit
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited) {
      setShowWelcome(true);
      localStorage.setItem('hasVisited', 'true');
    }
    
    const user = getUserData();
    setUserData(user || { bookmarks: [], recentlyViewed: [] });
  }, [refreshKey]);

  useEffect(() => {
    // Listen for storage changes to refresh bookmarks
    const handleStorageChange = () => {
      const user = getUserData();
      setUserData(user);
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleDismissWelcome = () => {
    setShowWelcome(false);
    markAsReturningUser();
  };

  const filteredBooks = books;

  const recentlyViewedBooks = (userData?.recentlyViewed && userData.recentlyViewed.length > 0) 
    ? books.filter(book => userData.recentlyViewed?.includes(book.id))
        .sort((a, b) => {
          const recentlyViewed = userData.recentlyViewed || [];
          const aIndex = recentlyViewed.indexOf(a.id);
          const bIndex = recentlyViewed.indexOf(b.id);
          return aIndex - bIndex;
        })
    : [];

  if (!userData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900">
      <AuthNav />

      <div className="pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          {/* Welcome Banner - First Time Users */}
          {showWelcome && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 bg-gradient-to-r from-stone-600 to-stone-700 text-stone-50 rounded-2xl p-6 shadow-lg relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Welcome to PM Standards Hub! 🎉</h2>
                    <p className="text-stone-100">
                      Start by exploring the Standards Library below. You can bookmark your favorites and compare different standards.
                    </p>
                  </div>
                  <button
                    onClick={handleDismissWelcome}
                    className="text-stone-200 hover:text-white transition-colors"
                    aria-label="Dismiss welcome message"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute top-0 right-0 opacity-10">
                <svg className="w-40 h-40 text-stone-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
                </svg>
              </div>
            </motion.div>
          )}

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-stone-800 dark:text-stone-100">
              Standards Library
            </h1>
            <p className="text-lg text-stone-600 dark:text-stone-300">
              Browse and explore project management standards
            </p>
          </motion.div>

          {/* Quick Access Section - Recently Viewed */}
          {recentlyViewedBooks.length > 0 && (
            <div className="mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-4 text-stone-800 dark:text-stone-100 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-stone-600 dark:text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Recently Viewed
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recentlyViewedBooks.slice(0, 3).map((book, index) => (
                    <BookCard key={`recent-${book.id}`} book={book} delay={index * 0.1} />
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* All Standards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-6 text-stone-800 dark:text-stone-100">
              All Standards ({filteredBooks.length})
            </h2>

            {/* Empty State - No Books */}
            {books.length === 0 && (
              <div className="text-center py-20">
                <svg className="w-24 h-24 text-stone-400 dark:text-stone-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <h3 className="text-2xl font-bold mb-2 text-stone-800 dark:text-stone-100">
                  No Standards Available
                </h3>
                <p className="text-stone-600 dark:text-stone-300">
                  Please check back later.
                </p>
              </div>
            )}

            {/* Book Grid */}
            {filteredBooks.length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBooks.map((book, index) => (
                  <BookCard key={`all-${book.id}`} book={book} delay={index * 0.1} />
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}