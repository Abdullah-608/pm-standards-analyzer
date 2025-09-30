'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Button from '@/components/Button';
import FeatureCard from '@/components/FeatureCard';
import AnimatedBooks from '@/components/AnimatedBooks';

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-stone-100 via-stone-50 to-stone-100 dark:from-stone-900 dark:via-stone-800 dark:to-stone-900 relative overflow-hidden min-h-screen flex items-center">
        {/* Book decorative elements */}
        <div className="absolute top-20 left-10 opacity-5 dark:opacity-5">
          <svg className="w-32 h-32 text-stone-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm6 9.09c0 4-2.55 7.7-6 8.83-3.45-1.13-6-4.82-6-8.83V6.39l6-2.25 6 2.25v4.7z"/>
            <path d="M9 8h6v2H9zm0 3h6v2H9zm0 3h4v2H9z"/>
          </svg>
        </div>
        <div className="absolute bottom-20 right-10 opacity-5 dark:opacity-5 rotate-12">
          <svg className="w-40 h-40 text-stone-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
          </svg>
        </div>
        
        <div className="container mx-auto relative z-10 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-stone-700 to-stone-800 bg-clip-text text-transparent leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Compare Global Project Management Standards Easily
              </motion.h1>

             
            </motion.div>

            {/* Right Side - Animated Book */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative h-96 lg:h-[500px]"
            >
              <AnimatedBooks />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 sm:px-8 lg:px-12 bg-gradient-to-b from-stone-50 to-stone-100 dark:from-stone-900 dark:to-stone-800 relative">
        {/* Book spine decoration */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-64 bg-gradient-to-b from-stone-600 to-stone-700 opacity-15"></div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-64 bg-gradient-to-b from-stone-600 to-stone-700 opacity-15"></div>
        
        <div className="container mx-auto max-w-7xl">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <svg className="w-16 h-16 text-stone-600 dark:text-stone-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-stone-800 dark:text-stone-100">
              Powerful Features
            </h2>
            <p className="text-xl text-stone-600 dark:text-stone-300 max-w-3xl mx-auto leading-relaxed">
              Everything you need to master project management standards
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            <FeatureCard
              icon={
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              }
              title="Standards Repository"
              description="Browse PMBOK 7, PRINCE2, and ISO standards in a comprehensive searchable library. Access detailed documentation, guidelines, and best practices all in one place."
              delay={0}
            />
            <FeatureCard
              icon={
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              }
              title="Comparison Engine"
              description="Perform side-by-side comparisons of different standards. Get deep links to specific sections and understand the nuances between different methodologies."
              delay={0.1}
            />
            <FeatureCard
              icon={
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              title="Insights Dashboard"
              description="View comprehensive summaries of similarities, differences, and unique points across standards. Make informed decisions with data-driven insights."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 relative">
        {/* Decorative book pages background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-40 h-56 border-2 border-stone-500 rounded-lg rotate-6"></div>
          <div className="absolute bottom-20 right-20 w-40 h-56 border-2 border-stone-500 rounded-lg -rotate-12"></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <svg className="w-16 h-16 text-stone-600 dark:text-stone-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
        </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-stone-800 dark:text-stone-100">
              How It Works
            </h2>
            <p className="text-xl text-stone-600 dark:text-stone-300 max-w-3xl mx-auto leading-relaxed">
              Three simple steps to master project management standards
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {[
              {
                step: '01',
                title: 'Upload or Access',
                description: 'Access our comprehensive library of PM standards or upload your own documents for analysis.',
                icon: (
                  <svg className="w-8 h-8 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'Compare Standards',
                description: 'Use our powerful comparison engine to analyze different standards side-by-side with detailed insights.',
                icon: (
                  <svg className="w-8 h-8 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Generate Processes',
                description: 'Create tailored project management processes based on your selected standards and requirements.',
                icon: (
                  <svg className="w-8 h-8 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="flex flex-col md:flex-row items-center gap-10 mb-16 last:mb-0"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <motion.div
                  className="flex-shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-28 h-28 bg-gradient-to-br from-stone-200 to-stone-300 dark:from-stone-700 dark:to-stone-800 rounded-full flex items-center justify-center shadow-2xl border-4 border-stone-600">
                    {item.icon}
                  </div>
                </motion.div>
                <div className="flex-1 bg-gradient-to-br from-stone-100 to-stone-200 dark:from-stone-800 dark:to-stone-900 rounded-2xl p-10 shadow-xl border-2 border-stone-300 dark:border-stone-700">
                  <div className="text-7xl font-bold text-stone-300 dark:text-stone-700 mb-3 opacity-50">{item.step}</div>
                  <h3 className="text-3xl font-bold mb-4 text-stone-800 dark:text-stone-100">{item.title}</h3>
                  <p className="text-stone-600 dark:text-stone-300 text-lg leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button href="/signup" variant="primary" className="text-xl px-12 py-5 shadow-2xl">
              Start Comparing Now
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}