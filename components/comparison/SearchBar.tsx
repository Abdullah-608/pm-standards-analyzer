'use client';

import { useState, useEffect, useRef, memo, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  allKeywords: string[];
  onSearch: (query: string) => void;
  placeholder?: string;
}

const SearchBar = memo(function SearchBar({ allKeywords, onSearch, placeholder }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Memoize filtered suggestions to prevent infinite loops
  const filteredSuggestions = useMemo(() => {
    if (query.length < 2) {
      return [];
    }

    const queryLower = query.toLowerCase().trim();
    const prefixMatches = allKeywords.filter(kw => kw.startsWith(queryLower));
    const containsMatches = allKeywords.filter(kw => 
      kw.includes(queryLower) && !kw.startsWith(queryLower)
    );

    // Prioritize exact matches, then prefix, then contains
    const exactMatch = allKeywords.find(kw => kw === queryLower);
    const results = exactMatch 
      ? [exactMatch, ...prefixMatches.filter(kw => kw !== exactMatch), ...containsMatches]
      : [...prefixMatches, ...containsMatches];

    return results.slice(0, 15);
  }, [query, allKeywords]);

  // Update suggestions only when filtered results change
  useEffect(() => {
    setSuggestions(filteredSuggestions);
  }, [filteredSuggestions]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
    setSelectedIndex(-1);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    onSearch(suggestion);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      onSearch(query.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      handleSuggestionClick(suggestions[selectedIndex]);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            placeholder={placeholder || 'Search topics (e.g., risk management, stakeholder engagement...)'}
            className="w-full pl-12 pr-12 py-4 bg-white dark:bg-stone-800 border-2 border-stone-300 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-600 focus:border-transparent text-stone-800 dark:text-stone-100 placeholder-stone-400 text-lg transition-all shadow-md"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-stone-100 dark:hover:bg-stone-700 rounded-full transition-colors"
              aria-label="Clear search"
            >
              <X className="w-5 h-5 text-stone-400" />
            </button>
          )}
        </div>

        <AnimatePresence>
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              ref={suggestionsRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute z-50 w-full mt-2 bg-white dark:bg-stone-800 border-2 border-stone-300 dark:border-stone-700 rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="max-h-80 overflow-y-auto">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className={`w-full px-4 py-3 text-left hover:bg-amber-50 dark:hover:bg-stone-700 transition-colors ${
                      index === selectedIndex
                        ? 'bg-amber-100 dark:bg-stone-700'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Search className="w-4 h-4 text-stone-400 flex-shrink-0" />
                      <span className="text-stone-900 dark:text-stone-100 capitalize">
                        {suggestion}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
});

export default SearchBar;
