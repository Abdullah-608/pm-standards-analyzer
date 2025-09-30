'use client';

import { motion } from 'framer-motion';

export default function ComparisonSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Summary Skeleton */}
      <div className="bg-stone-100 dark:bg-stone-800/50 rounded-xl p-8 shadow-xl border-2 border-stone-300 dark:border-stone-700">
        <div className="h-8 bg-stone-300 dark:bg-stone-600 rounded w-1/3 mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-stone-300 dark:bg-stone-600 rounded w-full"></div>
          <div className="h-4 bg-stone-300 dark:bg-stone-600 rounded w-5/6"></div>
          <div className="h-4 bg-stone-300 dark:bg-stone-600 rounded w-4/5"></div>
        </div>
      </div>

      {/* Three Column Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1 - Green Text */}
        <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-green-300 dark:border-green-700 overflow-hidden shadow-lg">
          <div className="bg-green-50 dark:bg-green-900/20 px-6 py-4 border-b-2 border-green-300 dark:border-green-700">
            <div className="h-6 bg-green-400 dark:bg-green-500 rounded w-2/3 mb-2"></div>
            <div className="h-4 bg-green-300 dark:bg-green-600 rounded w-1/2"></div>
          </div>
          <div className="p-5 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border-l-4 border-green-500">
                <div className="space-y-2 mb-3">
                  <div className="h-3 bg-green-400 dark:bg-green-500 rounded w-full"></div>
                  <div className="h-3 bg-green-400 dark:bg-green-500 rounded w-5/6"></div>
                  <div className="h-3 bg-green-300 dark:bg-green-600 rounded w-4/5"></div>
                </div>
                <div className="flex gap-2">
                  <div className="h-5 bg-green-300 dark:bg-green-600 rounded-full w-24"></div>
                  <div className="h-5 bg-green-300 dark:bg-green-600 rounded-full w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2 - Orange Text */}
        <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-orange-300 dark:border-orange-700 overflow-hidden shadow-lg">
          <div className="bg-orange-50 dark:bg-orange-900/20 px-6 py-4 border-b-2 border-orange-300 dark:border-orange-700">
            <div className="h-6 bg-orange-400 dark:bg-orange-500 rounded w-2/3 mb-2"></div>
            <div className="h-4 bg-orange-300 dark:bg-orange-600 rounded w-1/2"></div>
          </div>
          <div className="p-5 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-lg border-l-4 border-orange-500">
                <div className="space-y-2 mb-3">
                  <div className="h-3 bg-orange-400 dark:bg-orange-500 rounded w-full"></div>
                  <div className="h-3 bg-orange-400 dark:bg-orange-500 rounded w-5/6"></div>
                  <div className="h-3 bg-orange-300 dark:bg-orange-600 rounded w-4/5"></div>
                </div>
                <div className="flex gap-2">
                  <div className="h-5 bg-orange-300 dark:bg-orange-600 rounded-full w-24"></div>
                  <div className="h-5 bg-orange-300 dark:bg-orange-600 rounded-full w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3 - Blue Text */}
        <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-blue-300 dark:border-blue-700 overflow-hidden shadow-lg">
          <div className="bg-blue-50 dark:bg-blue-900/20 px-6 py-4 border-b-2 border-blue-300 dark:border-blue-700">
            <div className="h-6 bg-blue-400 dark:bg-blue-500 rounded w-2/3 mb-2"></div>
            <div className="h-4 bg-blue-300 dark:bg-blue-600 rounded w-1/2"></div>
          </div>
          <div className="p-5 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg border-l-4 border-blue-500">
                <div className="space-y-2 mb-3">
                  <div className="h-3 bg-blue-400 dark:bg-blue-500 rounded w-full"></div>
                  <div className="h-3 bg-blue-400 dark:bg-blue-500 rounded w-5/6"></div>
                  <div className="h-3 bg-blue-300 dark:bg-blue-600 rounded w-4/5"></div>
                </div>
                <div className="flex gap-2">
                  <div className="h-5 bg-blue-300 dark:bg-blue-600 rounded-full w-24"></div>
                  <div className="h-5 bg-blue-300 dark:bg-blue-600 rounded-full w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
