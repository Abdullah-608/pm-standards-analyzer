'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, CheckCircle } from 'lucide-react';
import type { ProjectRecommendation } from '@/lib/insightsEngine';

interface ProcessFlowVisualizationProps {
  recommendation: ProjectRecommendation;
}

const ProcessFlowVisualization = memo(function ProcessFlowVisualization({ recommendation }: ProcessFlowVisualizationProps) {
  const phases = recommendation.processRecommendations;

  const getPhaseIcon = (phaseName: string) => {
    const name = phaseName.toLowerCase();
    if (name.includes('initiat')) return '🚀';
    if (name.includes('plan')) return '📋';
    if (name.includes('execut')) return '⚙️';
    if (name.includes('monitor') || name.includes('control')) return '📊';
    if (name.includes('clos')) return '✅';
    return '📌';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-stone-800 rounded-xl border-2 border-stone-300 dark:border-stone-700 p-6 shadow-lg"
    >
      <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-6 flex items-center gap-3 border-b-2 border-stone-300 dark:border-stone-600 pb-4">
        <Play className="w-6 h-6" />
        Recommended Process Flow
      </h2>

      {/* Process Timeline */}
      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute left-8 top-12 bottom-12 w-1 bg-stone-600 hidden md:block rounded-full" />

        <div className="space-y-6">
          {phases.map((phase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="relative"
            >
              {/* Phase Card */}
              <div className="bg-stone-100 dark:bg-stone-800/50 rounded-xl p-5 border-2 border-stone-300 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-600 hover:shadow-xl transition-all ml-0 md:ml-20 shadow-md">
                {/* Phase Emoji Badge */}
                <div className="absolute -left-0 md:-left-20 top-4 w-14 h-14 bg-gradient-to-br from-stone-600 to-stone-700 dark:from-stone-600 dark:to-stone-500 rounded-full flex items-center justify-center text-2xl shadow-lg border-4 border-white dark:border-stone-900">
                  {getPhaseIcon(phase.phase)}
                </div>

                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                    <span className="text-purple-600 dark:text-purple-400">{phase.phase}</span>
                  </h3>
                  <span className="px-3 py-1 bg-purple-600 text-white rounded text-xs font-semibold whitespace-nowrap">
                    {phase.standardReference}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {phase.recommendations.slice(0, 3).map((rec, rIdx) => (
                    <div key={rIdx} className="flex gap-2 pl-4 border-l-2 border-stone-300 dark:border-stone-600">
                      <CheckCircle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                      <p>
                        <span className="text-purple-600 dark:text-purple-400 font-semibold">{rec.split(':')[0]}:</span>
                        {rec.includes(':') ? rec.substring(rec.indexOf(':') + 1) : rec}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrow to Next Phase */}
              {idx < phases.length - 1 && (
                <div className="hidden md:flex items-center justify-center py-3">
                  <ArrowRight className="w-5 h-5 text-stone-400" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

export default ProcessFlowVisualization;
