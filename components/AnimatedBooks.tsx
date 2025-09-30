'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function AnimatedBooks() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return static version during SSR
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-64 h-80">
          <div className="absolute inset-0 bg-gradient-to-br from-stone-600 to-stone-700 rounded-2xl shadow-2xl border-8 border-stone-800 flex flex-col items-center justify-center p-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-stone-100 mb-4">PM</div>
              <div className="text-2xl text-stone-200 font-semibold mb-6">Standards</div>
              <div className="w-16 h-1 bg-stone-300 mx-auto mb-6"></div>
              <div className="space-y-2 text-stone-200">
                <div className="text-sm font-medium">PMBOK</div>
                <div className="text-sm font-medium">PRINCE2</div>
                <div className="text-sm font-medium">ISO 21500</div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-6 h-full bg-stone-800 rounded-l-2xl shadow-xl"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-stone-300 to-stone-400 rounded-r-2xl transform translate-x-2 translate-y-2 -z-10 shadow-2xl"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-stone-200 to-stone-300 rounded-r-2xl transform translate-x-3 translate-y-3 -z-20 shadow-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-1000">
      {/* Single Large Book */}
      <motion.div
        className="relative w-64 h-80"
        animate={{
          rotateY: [0, 15, 0, -15, 0],
          y: [0, -20, 0],
        }}
        transition={{
          rotateY: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          },
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Main Book */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-600 to-stone-700 rounded-2xl shadow-2xl border-8 border-stone-800 flex flex-col items-center justify-center p-8">
          {/* Book Title */}
          <div className="text-center">
            <motion.div
              className="text-6xl font-bold text-stone-100 mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              PM
            </motion.div>
            <div className="text-2xl text-stone-200 font-semibold mb-6">Standards</div>
            <div className="w-16 h-1 bg-stone-300 mx-auto mb-6"></div>
            <div className="space-y-2 text-stone-200">
              <div className="text-sm font-medium">PMBOK</div>
              <div className="text-sm font-medium">PRINCE2</div>
              <div className="text-sm font-medium">ISO 21500</div>
            </div>
          </div>
        </div>

        {/* Book Spine */}
        <div className="absolute top-0 left-0 w-6 h-full bg-stone-800 rounded-l-2xl shadow-xl"></div>

        {/* Book Pages Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-stone-300 to-stone-400 rounded-r-2xl transform translate-x-2 translate-y-2 -z-10 shadow-2xl"
          animate={{ x: [2, 4, 2], y: [2, 4, 2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        ></motion.div>

        {/* Page Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-200 to-stone-300 rounded-r-2xl transform translate-x-3 translate-y-3 -z-20 shadow-xl"></div>
      </motion.div>

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-stone-400/20 to-transparent blur-3xl -z-10"></div>
    </div>
  );
}
