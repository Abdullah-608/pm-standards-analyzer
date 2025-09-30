'use client';

export function InsightsSkeleton() {
  return (
    <div className="space-y-8">
      {/* Summary Skeleton */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 shadow-lg">
        <div className="h-8 bg-white/20 rounded-lg w-3/4 mb-4 animate-pulse" />
        <div className="h-6 bg-white/20 rounded-lg w-full mb-2 animate-pulse" />
        <div className="h-6 bg-white/20 rounded-lg w-5/6 animate-pulse" />
      </div>

      {/* Three Column Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((col) => (
          <div key={col} className="bg-white dark:bg-stone-800 rounded-xl border-2 border-stone-200 dark:border-stone-700 overflow-hidden">
            <div className="px-4 py-3 border-b-2 border-stone-200 dark:border-stone-700">
              <div className="h-6 bg-stone-200 dark:bg-stone-700 rounded w-2/3 animate-pulse" />
            </div>
            <div className="p-4 space-y-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="p-3 rounded-lg border-l-4 border-stone-300 dark:border-stone-600">
                  <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-full mb-2 animate-pulse" />
                  <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-4/5 animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Process Flow Skeleton */}
      <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-stone-200 dark:border-stone-700 p-6">
        <div className="h-8 bg-stone-200 dark:bg-stone-700 rounded-lg w-1/2 mb-6 animate-pulse" />
        
        <div className="space-y-6">
          {[1, 2, 3, 4, 5].map((phase) => (
            <div key={phase} className="relative">
              <div className="bg-stone-50 dark:bg-stone-900/50 rounded-xl p-5 border-2 border-stone-200 dark:border-stone-700 ml-0 md:ml-20">
                <div className="h-6 bg-stone-200 dark:bg-stone-700 rounded w-1/3 mb-3 animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-full animate-pulse" />
                  <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-5/6 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContextSelectorSkeleton() {
  return (
    <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-stone-200 dark:border-stone-700 p-6">
      <div className="h-8 bg-stone-200 dark:bg-stone-700 rounded-lg w-1/3 mb-6 animate-pulse" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((col) => (
          <div key={col}>
            <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-1/2 mb-3 animate-pulse" />
            <div className="h-12 bg-stone-100 dark:bg-stone-900 border-2 border-stone-300 dark:border-stone-600 rounded-lg animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
