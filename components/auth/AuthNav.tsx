'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function AuthNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-stone-100/95 dark:bg-stone-900/95 backdrop-blur-md border-b border-stone-300 dark:border-stone-700 shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-stone-700 to-stone-800 rounded-md flex items-center justify-center shadow-md">
                <span className="text-stone-50 font-bold text-lg">PM</span>
              </div>
              <span className="font-bold text-xl text-stone-800 dark:text-stone-200 hidden sm:block tracking-tight">
                PM Standards
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
           
            <Link
              href="/compare"
              className="text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors font-medium"
            >
              Compare Standards
            </Link>
            <Link
              href="/insights"
              className="text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors font-medium"
            >
              Insights Dashboard
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                className="w-full h-0.5 bg-stone-700 dark:bg-stone-300"
                animate={isMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="w-full h-0.5 bg-stone-700 dark:bg-stone-300"
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              />
              <motion.span
                className="w-full h-0.5 bg-stone-700 dark:bg-stone-300"
                animate={isMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
              />
            </div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={isMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-3">
           
            <Link
              href="/compare"
              className="block text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Compare Standards
            </Link>
            <Link
              href="/insights"
              className="block text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Insights Dashboard
            </Link>
            
          </div>
        </motion.div>
      </nav>
    </header>
  );
}

