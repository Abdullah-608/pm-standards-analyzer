'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import type { ProjectContext, ProjectRecommendation } from '@/lib/insightsEngine';

interface InsightsSummaryProps {
  context: ProjectContext;
  recommendation: ProjectRecommendation;
}

const InsightsSummary = memo(function InsightsSummary({ context, recommendation }: InsightsSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Executive Summary */}
      <div className="bg-gradient-to-br from-stone-100 to-stone-200 dark:from-stone-800 dark:to-stone-700 rounded-xl p-8 shadow-xl border-2 border-stone-300 dark:border-stone-600">
        <h2 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-stone-100 mb-5 flex items-center gap-3 border-b-2 border-stone-300 dark:border-stone-600 pb-4">
          <Sparkles className="w-7 h-7" />
          AI-Generated Insights
        </h2>
        <p className="text-stone-700 dark:text-stone-300 text-lg leading-relaxed mb-5">
          {recommendation.summary}
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="px-4 py-2 bg-stone-200 dark:bg-stone-700 border-2 border-stone-300 dark:border-stone-600 rounded-lg text-stone-800 dark:text-stone-200 font-medium">{context.type}</span>
          <span className="px-4 py-2 bg-stone-200 dark:bg-stone-700 border-2 border-stone-300 dark:border-stone-600 rounded-lg text-stone-800 dark:text-stone-200 font-medium">{context.scale.split('(')[0].trim()}</span>
          <span className="px-4 py-2 bg-stone-200 dark:bg-stone-700 border-2 border-stone-300 dark:border-stone-600 rounded-lg text-stone-800 dark:text-stone-200 font-medium">{context.complexity.split('(')[0].trim()}</span>
        </div>
      </div>

      {/* Three-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended Standards */}
        <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-green-300 dark:border-green-700 overflow-hidden flex flex-col shadow-lg">
          <div className="bg-green-50 dark:bg-green-900/20 px-6 py-4 border-b-2 border-green-300 dark:border-green-700 flex-shrink-0">
            <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
              Best Fit Standards
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              {recommendation.recommendedStandards.length} recommended
            </p>
          </div>
          <div className="p-5 space-y-3 flex-1 overflow-y-auto max-h-[400px]">
            {recommendation.recommendedStandards.map((std, idx) => (
              <div key={idx} className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border-l-4 border-green-500 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-base text-stone-900 dark:text-stone-100"><span className="text-green-600 dark:text-green-400">{std.name}</span></h4>
                  <span className="px-2 py-1 bg-green-600 text-white rounded text-xs font-bold">
                    {std.fitScore}%
                  </span>
                </div>
                <p className="text-sm text-stone-700 dark:text-stone-300 mb-2 leading-relaxed">
                  <span className="text-green-700 dark:text-green-400 font-semibold">Reason:</span> {std.reason}
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-400 border-t border-stone-200 dark:border-stone-700 pt-2">
                  <span className="text-green-600 dark:text-green-400 font-semibold">Primary Use:</span> {std.primaryUse}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-blue-300 dark:border-blue-700 overflow-hidden flex flex-col shadow-lg">
          <div className="bg-blue-50 dark:bg-blue-900/20 px-6 py-4 border-b-2 border-blue-300 dark:border-blue-700">
            <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              Best Practices
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              {recommendation.bestPractices.length} key practices
            </p>
          </div>
          <div className="p-5 space-y-2 flex-1 overflow-y-auto max-h-[400px]">
            {recommendation.bestPractices.map((practice, idx) => (
              <div key={idx} className="flex gap-2 p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg border-l-4 border-blue-500">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">{practice.split(':')[0]}:</span>
                  {practice.includes(':') ? practice.substring(practice.indexOf(':') + 1) : practice}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Potential Challenges */}
        <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-orange-300 dark:border-orange-700 overflow-hidden flex flex-col shadow-lg">
          <div className="bg-orange-50 dark:bg-orange-900/20 px-6 py-4 border-b-2 border-orange-300 dark:border-orange-700">
            <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              Potential Challenges
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              {recommendation.potentialChallenges.length} to watch for
            </p>
          </div>
          <div className="p-5 space-y-2 flex-1 overflow-y-auto max-h-[400px]">
            {recommendation.potentialChallenges.map((challenge, idx) => (
              <div key={idx} className="flex gap-2 p-3 bg-orange-50 dark:bg-orange-900/10 rounded-lg border-l-4 border-orange-500">
                <AlertTriangle className="w-4 h-4 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">{challenge.split(':')[0]}:</span>
                  {challenge.includes(':') ? challenge.substring(challenge.indexOf(':') + 1) : challenge}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default InsightsSummary;
