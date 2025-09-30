export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-stone-50 to-stone-100 dark:from-stone-900 dark:via-stone-800 dark:to-stone-900 flex items-center justify-center">
      <div className="text-center">
        {/* Book loading animation */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-20 h-20 text-stone-600 dark:text-stone-400 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
            </svg>
          </div>
          <div className="absolute inset-0 border-4 border-stone-600 dark:border-stone-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <h2 className="text-xl font-semibold text-stone-800 dark:text-stone-100 mb-2">Loading...</h2>
        <p className="text-stone-600 dark:text-stone-300">Please wait</p>
      </div>
    </div>
  );
}
