'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Book, CheckCircle2, Circle } from 'lucide-react';

interface BookOption {
  id: string;
  name: string;
  fullName: string;
}

interface BookSelectorProps {
  books: BookOption[];
  selectedBooks: string[];
  onToggleBook: (bookId: string) => void;
}

const BookSelector = memo(function BookSelector({ books, selectedBooks, onToggleBook }: BookSelectorProps) {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-stone-800 dark:text-stone-100 flex items-center gap-2">
        <Book className="w-6 h-6 text-stone-700 dark:text-stone-300" />
        Select Standards to Compare
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => {
          const isSelected = selectedBooks.includes(book.id);

          return (
            <motion.button
              key={book.id}
              onClick={() => onToggleBook(book.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative p-6 rounded-xl border-2 transition-all text-left ${
                isSelected
                  ? 'border-stone-700 bg-stone-100 dark:bg-stone-700 shadow-xl'
                  : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-stone-400 dark:hover:border-stone-600 shadow-lg hover:shadow-xl'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Book className={`w-5 h-5 flex-shrink-0 ${
                      isSelected ? 'text-stone-700 dark:text-stone-300' : 'text-stone-400'
                    }`} />
                    <h4 className="font-bold text-lg text-stone-900 dark:text-stone-100">
                      {book.name}
                    </h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
                    {book.fullName}
                  </p>
                </div>

                <div className="flex-shrink-0">
                  {isSelected ? (
                    <CheckCircle2 className="w-6 h-6 text-stone-700 dark:text-stone-300" />
                  ) : (
                    <Circle className="w-6 h-6 text-stone-300 dark:text-stone-600" />
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400 mt-4">
        <span className="font-semibold text-stone-700 dark:text-stone-300">
          {selectedBooks.length} {selectedBooks.length === 1 ? 'standard' : 'standards'} selected
        </span>
        {selectedBooks.length < 2 && (
          <span className="text-stone-500 dark:text-stone-400">
            • Select at least 2 to compare
          </span>
        )}
      </div>
    </div>
  );
});

export default BookSelector;
