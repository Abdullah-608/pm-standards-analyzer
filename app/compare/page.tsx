'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Search as SearchIcon, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import SearchBar from '@/components/comparison/SearchBar';
import BookSelector from '@/components/comparison/BookSelector';
import ComparisonResults from '@/components/comparison/ComparisonResults';
import ComparisonSkeleton from '@/components/comparison/ComparisonSkeleton';
import type { StructuredStandard } from '@/types/standards';
import { extractKeywords, searchSections } from '@/lib/searchUtils';
import { compareWithGemini, type GeminiComparison } from '@/lib/geminiApi';
import type { SearchResult } from '@/lib/searchUtils';
import { getMergedTopics, getTopTopics } from '@/lib/popularTopics';

export default function ComparePage() {
  const [standards, setStandards] = useState<StructuredStandard[]>([]);
  const [allKeywords, setAllKeywords] = useState<string[]>([]);
  const [selectedBooks, setSelectedBooks] = useState<string[]>(['pmbok', 'prince2', 'iso21500']);
  const [searchQuery, setSearchQuery] = useState('');
  const [isComparing, setIsComparing] = useState(false);
  const [comparison, setComparison] = useState<GeminiComparison | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load JSON data
  useEffect(() => {
    const loadStandards = async () => {
      try {
        const cacheBuster = Date.now();
        const [pmbok, prince2, iso] = await Promise.all([
          fetch(`/data/content/pmbok.json?v=${cacheBuster}`).then(r => r.json()),
          fetch(`/data/content/prince2.json?v=${cacheBuster}`).then(r => r.json()),
          fetch(`/data/content/iso.json?v=${cacheBuster}`).then(r => r.json()),
        ]);
        
        setStandards([pmbok, prince2, iso]);
        
        // Extract all keywords for autocomplete
        const pmbokKeywords = extractKeywords(pmbok);
        const prince2Keywords = extractKeywords(prince2);
        const isoKeywords = extractKeywords(iso);
        
        const extractedKeywords = Array.from(new Set([
          ...pmbokKeywords,
          ...prince2Keywords,
          ...isoKeywords,
        ]));
        
        // Merge with popular PM topics for better suggestions
        const mergedTopics = getMergedTopics(extractedKeywords);
        
        setAllKeywords(mergedTopics);
        console.log(`✅ Loaded ${mergedTopics.length} search topics (${extractedKeywords.length} from content + popular topics)`);
      } catch (error) {
        console.error('❌ Error loading standards:', error);
        setError('Failed to load standards data');
      }
    };

    loadStandards();
  }, []);

  const handleToggleBook = useCallback((bookId: string) => {
    setSelectedBooks(prev => {
      if (prev.includes(bookId)) {
        return prev.filter(id => id !== bookId);
      } else {
        return [...prev, bookId];
      }
    });
  }, []);

  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim() || selectedBooks.length < 2) {
      if (selectedBooks.length < 2) {
        setError('Please select at least 2 standards to compare');
      }
      return;
    }

    setSearchQuery(query);
    setError(null);
    setIsComparing(true);
    setComparison(null);

    try {
      // Search across selected standards
      const selectedStandards = standards.filter(s => selectedBooks.includes(s.id));
      
      // Get top 3 sections per standard
      const allResults: SearchResult[] = [];
      selectedStandards.forEach(standard => {
        const results = searchSections(query, standard, 3);
        allResults.push(...results);
      });

      console.log(`🔍 Found ${allResults.length} relevant sections for query`);

      if (allResults.length === 0) {
        setError(`No results found for &quot;${query}&quot;. Try a different search term.`);
        setIsComparing(false);
        return;
      }

      // Call Gemini API for comparison
      console.log('🤖 Calling Gemini API for analysis...');
      const geminiResult = await compareWithGemini(query, allResults);
      
      setComparison(geminiResult);
      console.log('✅ Gemini analysis complete');
    } catch (err) {
      console.error('❌ Comparison error:', err);
      setError(err instanceof Error ? err.message : 'Failed to compare standards. Please try again.');
    } finally {
      setIsComparing(false);
    }
  }, [standards, selectedBooks]);

  const bookOptions = useMemo(() => [
    { id: 'pmbok', name: 'PMBOK', fullName: 'Project Management Body of Knowledge (7th Edition)' },
    { id: 'prince2', name: 'PRINCE2', fullName: 'Managing Successful Projects with PRINCE2' },
    { id: 'iso21500', name: 'ISO 21500', fullName: 'ISO 21500:2021 - Project Management Guidance' },
  ], []);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900">
      <div className="pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <Link
              href="/library"
              className="inline-flex items-center gap-2 mb-6 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Library</span>
            </Link>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-stone-700 to-stone-800 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-stone-50" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-stone-800 dark:text-stone-100">
                  Compare Standards
                </h1>
              </div>
            </div>
            <p className="text-lg text-stone-600 dark:text-stone-300 max-w-3xl">
              Search any project management topic to see how PMBOK, PRINCE2, and ISO 21500 approach it - powered by AI
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-10"
          >
            <SearchBar
              allKeywords={allKeywords}
              onSearch={handleSearch}
              placeholder="Search topics (e.g., risk management, stakeholder engagement...)"
            />
          </motion.div>

      {/* Main Content */}
      <div className="space-y-10">
        {/* Book Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <BookSelector
            books={bookOptions}
            selectedBooks={selectedBooks}
            onToggleBook={handleToggleBook}
          />
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl p-4 text-red-800 dark:text-red-200"
            >
              <p className="font-medium">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        {isComparing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ComparisonSkeleton />
          </motion.div>
        )}

        {/* Comparison Results */}
        {comparison && searchQuery && !isComparing && (
          <ComparisonResults comparison={comparison} query={searchQuery} />
        )}

        {/* Empty State */}
        {!comparison && !isComparing && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center py-20 bg-white dark:bg-stone-800 rounded-xl border-2 border-dashed border-stone-300 dark:border-stone-700 shadow-lg"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-stone-200 dark:bg-stone-700 rounded-full mb-6">
              <SearchIcon className="w-10 h-10 text-stone-600 dark:text-stone-300" />
            </div>
            <h3 className="text-2xl font-bold text-stone-800 dark:text-stone-100 mb-3">
              Start Comparing
            </h3>
            <p className="text-stone-600 dark:text-stone-400 text-lg max-w-lg mx-auto mb-10">
              Select at least 2 standards and search for a topic to see AI-powered comparison
            </p>
            
            <div className="max-w-5xl mx-auto">
              <p className="text-sm text-stone-500 dark:text-stone-400 mb-4 font-medium">
                Popular Topics:
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {getTopTopics(16).map(topic => (
                  <button
                    key={topic}
                    onClick={() => handleSearch(topic)}
                    className="px-4 py-2 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 rounded-lg text-sm font-medium hover:bg-stone-200 dark:hover:bg-stone-600 transition-all capitalize border border-stone-300 dark:border-stone-600"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
        </div>
      </div>
    </div>
  );
}