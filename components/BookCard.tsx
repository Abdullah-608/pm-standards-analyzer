'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Book } from '@/lib/books';

interface BookCardProps {
  book: Book;
  delay?: number;
}

const BookCard = memo(function BookCard({ book, delay = 0 }: BookCardProps) {

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-gradient-to-br from-stone-50 to-stone-100 dark:from-stone-800 dark:to-stone-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-stone-300 dark:border-stone-700"
    >
      {/* Book Icon/Thumbnail - Fixed Size */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-20 h-28 bg-gradient-to-br from-stone-600 to-stone-700 rounded-lg shadow-md flex items-center justify-center flex-shrink-0 border-4 border-stone-800">
          <svg className="w-10 h-10 text-stone-200" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
          </svg>
        </div>
        
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Title */}
          <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100 leading-tight line-clamp-2 min-h-[3.5rem] mb-3">
            {book.title}
          </h3>
          
          {/* Category Badge - Fixed Position */}
          <span className="inline-block px-3 py-1 bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs font-semibold rounded-full self-start">
            {book.category}
          </span>
        </div>
      </div>

      {/* Description - Fixed Height with Line Clamp */}
      <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed mb-6 line-clamp-3 h-[4.5rem] overflow-hidden">
        {book.description}
      </p>

      <Link
        href={`/viewer/${book.id}`}
        className="block w-full px-4 py-2 bg-gradient-to-r from-stone-700 to-stone-800 text-stone-50 rounded-lg hover:shadow-lg transition-all text-center font-semibold"
      >
        View Book
      </Link>
    </motion.div>
  );
});

export default BookCard;
