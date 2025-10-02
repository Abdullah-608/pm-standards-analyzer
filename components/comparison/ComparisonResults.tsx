'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, Lightbulb, BookOpen, ExternalLink } from 'lucide-react';
import type { GeminiComparison } from '@/lib/geminiApi';
import Link from 'next/link';

interface ComparisonResultsProps {
  comparison: GeminiComparison;
  query: string;
}

const ComparisonResults = memo(function ComparisonResults({ comparison, query }: ComparisonResultsProps) {
  // Map standard IDs to book IDs for viewer links
  const getBookId = (standardId: string): string => {
    const idMap: Record<string, string> = {
      'pmbok': '1',
      'prince2': '2',
      'iso21500': '3',
      'iso': '3'
    };
    return idMap[standardId.toLowerCase()] || standardId;
  };

  const highlightText = useMemo(() => (text: string, highlightedPhrase?: string) => {
    if (!highlightedPhrase) return text;

    try {
      const regex = new RegExp(`(${highlightedPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      const parts = text.split(regex);

      return (
        <>
          {parts.map((part, i) =>
            regex.test(part) ? (
              <mark key={i} className="bg-yellow-300 dark:bg-yellow-600/50 px-1 rounded font-semibold">
                {part}
              </mark>
            ) : (
              <span key={i}>{part}</span>
            )
          )}
        </>
      );
    } catch {
      return text;
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Summary */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8 shadow-xl border-2 border-primary/30">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 capitalize border-b-2 border-primary/30 pb-3">
          {query}
        </h2>
        <p className="text-foreground text-lg leading-relaxed">
          {comparison.summary}
        </p>
      </div>

      {/* Three-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Similarities */}
      {comparison.similarities.length > 0 && (
        <section className="bg-card rounded-xl border-2 border-green-300 dark:border-green-700 overflow-hidden flex flex-col shadow-lg">
          <div className="bg-green-50 dark:bg-green-900/20 px-6 py-4 border-b-2 border-green-300 dark:border-green-700 flex-shrink-0">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0" />
              Common Concepts
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {comparison.similarities.length} shared concept{comparison.similarities.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="p-5 space-y-3 flex-1 overflow-y-auto max-h-[600px]">
            {comparison.similarities.map((insight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border-l-4 border-green-500 shadow-sm hover:shadow-md transition-shadow"
              >
                <p className="text-sm text-foreground leading-relaxed mb-3">
                  {highlightText(insight.text, insight.highlightedText)}
                </p>

                {insight.sources && insight.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {insight.sources.map((source, sIdx) => (
                      <Link
                        key={sIdx}
                        href={`/viewer/${getBookId(source.standardId)}?page=${source.page}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded text-xs font-medium hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors group border border-green-300 dark:border-green-600"
                      >
                        <BookOpen className="w-3 h-3" />
                        {source.standardName} - p.{source.page}
                        <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Differences */}
      {comparison.differences.length > 0 && (
        <section className="bg-card rounded-xl border-2 border-orange-300 dark:border-orange-700 overflow-hidden flex flex-col shadow-lg">
          <div className="bg-orange-50 dark:bg-orange-900/20 px-6 py-4 border-b-2 border-orange-300 dark:border-orange-700 flex-shrink-0">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0" />
              Different Approaches
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {comparison.differences.length} key difference{comparison.differences.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="p-5 space-y-3 flex-1 overflow-y-auto max-h-[600px]">
            {comparison.differences.map((insight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-lg border-l-4 border-orange-500 shadow-sm hover:shadow-md transition-shadow"
              >
                <p className="text-sm text-foreground leading-relaxed mb-3">
                  {highlightText(insight.text, insight.highlightedText)}
                </p>

                {insight.sources && insight.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {insight.sources.map((source, sIdx) => (
                      <Link
                        key={sIdx}
                        href={`/viewer/${getBookId(source.standardId)}?page=${source.page}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded text-xs font-medium hover:bg-orange-200 dark:hover:bg-orange-900/50 transition-colors group border border-orange-300 dark:border-orange-600"
                      >
                        <BookOpen className="w-3 h-3" />
                        {source.standardName} - p.{source.page}
                        <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Unique Insights */}
      {comparison.unique.length > 0 && (
        <section className="bg-card rounded-xl border-2 border-blue-300 dark:border-blue-700 overflow-hidden flex flex-col shadow-lg">
          <div className="bg-blue-50 dark:bg-blue-900/20 px-6 py-4 border-b-2 border-blue-300 dark:border-blue-700 flex-shrink-0">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
              Unique Insights
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {comparison.unique.length} unique concept{comparison.unique.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="p-5 space-y-3 flex-1 overflow-y-auto max-h-[600px]">
            {comparison.unique.map((insight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow"
              >
                <p className="text-sm text-foreground leading-relaxed mb-3">
                  {highlightText(insight.text, insight.highlightedText)}
                </p>

                {insight.sources && insight.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {insight.sources.map((source, sIdx) => (
                      <Link
                        key={sIdx}
                        href={`/viewer/${getBookId(source.standardId)}?page=${source.page}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-xs font-medium hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors group border border-blue-300 dark:border-blue-600"
                      >
                        <BookOpen className="w-3 h-3" />
                        {source.standardName} - p.{source.page}
                        <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      )}
      </div>
    </motion.div>
  );
});

export default ComparisonResults;

