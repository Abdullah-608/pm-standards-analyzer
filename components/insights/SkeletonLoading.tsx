'use client';

export function InsightsSkeleton() {
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8 shadow-xl">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary/30 rounded-2xl"></div>
            <div className="space-y-3">
              <div className="h-8 w-64 bg-primary/30 rounded"></div>
              <div className="h-5 w-48 bg-primary/20 rounded"></div>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="w-10 h-10 bg-primary/30 rounded-xl"></div>
            <div className="w-10 h-10 bg-primary/30 rounded-xl"></div>
          </div>
        </div>
        
        {/* Quick Stats Skeleton */}
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-primary/10 rounded-xl p-4">
              <div className="h-8 w-12 bg-primary/30 rounded mb-2"></div>
              <div className="h-4 w-28 bg-primary/20 rounded"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Executive Summary Skeleton */}
      <div className="bg-card rounded-2xl border-2 border-border shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-secondary rounded-xl"></div>
          <div className="h-7 w-48 bg-secondary rounded"></div>
        </div>
        <div className="space-y-3">
          <div className="h-5 w-full bg-secondary rounded"></div>
          <div className="h-5 w-full bg-secondary rounded"></div>
          <div className="h-5 w-3/4 bg-secondary rounded"></div>
        </div>
      </div>

      {/* Standards Grid Skeleton */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-secondary rounded-xl"></div>
          <div className="h-7 w-56 bg-secondary rounded"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="bg-card rounded-2xl border-2 border-border p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div className="h-6 w-40 bg-secondary rounded"></div>
                <div className="w-16 h-8 bg-primary/30 rounded-full"></div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="h-4 w-full bg-secondary rounded"></div>
                <div className="h-4 w-full bg-secondary rounded"></div>
                <div className="h-4 w-2/3 bg-secondary rounded"></div>
              </div>
              <div className="pt-4 border-t border-border">
                <div className="h-4 w-3/4 bg-secondary rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process Timeline Skeleton */}
      <div className="bg-card rounded-2xl border-2 border-border shadow-lg p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-secondary rounded-xl"></div>
          <div className="h-7 w-56 bg-secondary rounded"></div>
        </div>
        
        <div className="space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="relative flex gap-4">
              {/* Timeline dot */}
              <div className="flex-shrink-0 w-12 h-12 bg-secondary rounded-full"></div>
              
              {/* Content */}
              <div className="flex-1 bg-background rounded-xl border border-border p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="h-6 w-48 bg-secondary rounded"></div>
                  <div className="w-20 h-6 bg-secondary rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 w-full bg-secondary rounded"></div>
                  <div className="h-4 w-full bg-secondary rounded"></div>
                  <div className="h-4 w-5/6 bg-secondary rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Best Practices & Challenges Grid Skeleton */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Best Practices */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-2xl border-2 border-green-200 dark:border-green-800 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-500/30 rounded-xl"></div>
            <div className="h-7 w-40 bg-green-500/20 rounded"></div>
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 bg-green-500/30 rounded-full flex-shrink-0"></div>
                <div className="h-4 flex-1 bg-green-500/20 rounded"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Challenges */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-2xl border-2 border-red-200 dark:border-red-800 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-500/30 rounded-xl"></div>
            <div className="h-7 w-48 bg-red-500/20 rounded"></div>
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 bg-red-500/30 rounded-full flex-shrink-0"></div>
                <div className="h-4 flex-1 bg-red-500/20 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Button Skeleton */}
      <div className="flex justify-center pt-8">
        <div className="w-64 h-14 bg-secondary rounded-xl"></div>
      </div>
    </div>
  );
}

export function ContextSelectorSkeleton() {
  return (
    <div className="bg-card rounded-xl border-2 border-border p-6">
      <div className="h-8 bg-secondary rounded-lg w-1/3 mb-6 animate-pulse" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((col) => (
          <div key={col}>
            <div className="h-4 bg-secondary rounded w-1/2 mb-3 animate-pulse" />
            <div className="h-12 bg-background border-2 border-primary/30 rounded-lg animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
