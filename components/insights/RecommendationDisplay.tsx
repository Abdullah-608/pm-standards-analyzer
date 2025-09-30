'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Layers } from 'lucide-react';
import Link from 'next/link';
import type { ProjectRecommendation } from '@/lib/insightsEngine';

interface RecommendationDisplayProps {
  recommendation: ProjectRecommendation;
}

const RecommendationDisplay = memo(function RecommendationDisplay({ recommendation }: RecommendationDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-stone-800 rounded-xl border-2 border-stone-200 dark:border-stone-700 p-6"
    >
      <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-6 flex items-center gap-2">
        <Layers className="w-6 h-6 text-purple-600" />
        Process Recommendations by Phase
      </h2>

      <div className="space-y-4">
        {recommendation.processRecommendations.map((phase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-stone-100 dark:bg-stone-800/50 rounded-xl p-5 border-l-4 border-stone-600 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                  <span className="text-purple-600 dark:text-purple-400">{phase.phase}</span>
                </h3>
                <span className="px-3 py-1 bg-purple-600 text-white rounded text-sm font-semibold">
                  {phase.standardReference}
                </span>
              </div>

              <div className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed space-y-3">
                {phase.recommendations.map((rec, rIdx) => (
                  <p key={rIdx} className="pl-4 border-l-2 border-stone-300 dark:border-stone-600">
                    <span className="text-purple-600 dark:text-purple-400 font-semibold">{rec.split(':')[0]}:</span>
                    {rec.includes(':') ? rec.substring(rec.indexOf(':') + 1) : rec}
                  </p>
                ))}
              </div>

            {phase.pageReferences && phase.pageReferences.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-3 border-t border-stone-200 dark:border-stone-700">
                <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">References:</span>
                {phase.pageReferences.map((ref, refIdx) => (
                  <Link
                    key={refIdx}
                    href={`/viewer/${ref.standardId}?page=${ref.page}`}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 rounded-full text-xs font-medium hover:bg-purple-200 dark:hover:bg-purple-900/60 transition-colors group"
                  >
                    <BookOpen className="w-3 h-3" />
                    {ref.title} - p.{ref.page}
                    <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Tailoring Guidance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-5 bg-gradient-to-br from-stone-100 to-stone-200 dark:from-stone-800 dark:to-stone-700 border-2 border-stone-300 dark:border-stone-600 rounded-xl shadow-lg"
      >
        <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-3 flex items-center gap-2">
          <Layers className="w-5 h-5" />
          Tailoring Guidance
        </h3>
        <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          {recommendation.tailoringGuidance}
        </p>
      </motion.div>
    </motion.div>
  );
});

export default RecommendationDisplay;
