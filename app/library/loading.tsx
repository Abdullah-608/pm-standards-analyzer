export default function LibraryLoading() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900 pt-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8 space-y-4">
          <div className="h-12 bg-stone-300 dark:bg-stone-700 rounded w-1/3 animate-pulse"></div>
          <div className="h-6 bg-stone-300 dark:bg-stone-700 rounded w-1/4 animate-pulse"></div>
        </div>
        <div className="h-16 bg-stone-300 dark:bg-stone-700 rounded-xl mb-8 animate-pulse"></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-stone-200 dark:bg-stone-800 rounded-2xl p-6 h-80 animate-pulse"></div>
          ))}
        </div>
      </div>
    </div>
  );
}

