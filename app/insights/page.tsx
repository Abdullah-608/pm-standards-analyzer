'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lightbulb, TrendingUp, Download, Copy, Loader2 } from 'lucide-react';
import Link from 'next/link';
import ProjectContextSelector from '@/components/insights/ProjectContextSelector';
import InsightsSummary from '@/components/insights/InsightsSummary';
import RecommendationDisplay from '@/components/insights/RecommendationDisplay';
import ProcessFlowVisualization from '@/components/insights/ProcessFlowVisualization';
import { InsightsSkeleton } from '@/components/insights/SkeletonLoading';
import { generateProjectRecommendation, type ProjectContext, type ProjectRecommendation } from '@/lib/insightsEngine';
import type { StructuredStandard } from '@/types/standards';

export default function InsightsPage() {
  const [standards, setStandards] = useState<StructuredStandard[]>([]);
  const [projectContext, setProjectContext] = useState<ProjectContext>({
    type: '',
    scale: '',
    complexity: '',
    details: '',
  });
  const [projectDetails, setProjectDetails] = useState('');
  const [recommendation, setRecommendation] = useState<ProjectRecommendation | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load standards data
  useEffect(() => {
    const loadStandards = async () => {
      try {
        const cacheBuster = Date.now();
        const [pmbok, prince2, iso] = await Promise.all([
          fetch(`/data/content/pmbok.json?v=${cacheBuster}`).then(r => r.json()),
          fetch(`/data/content/prince2.json?v=${cacheBuster}`).then(r => r.json()),
          fetch(`/data/content/iso.json?v=${cacheBuster}`).then(r => r.json()),
        ]);
        
        setStandards([pmbok, prince2, iso]);
      } catch (error) {
        console.error('❌ Error loading standards:', error);
        setError('Failed to load standards data');
      }
    };

    loadStandards();
  }, []);

  const handleGenerateRecommendation = async () => {
    if (!projectContext.type || !projectContext.scale || !projectContext.complexity) {
      setError('Please select all project context options');
      return;
    }

    setError(null);
    setIsGenerating(true);

    try {
      console.log('🤖 Generating recommendations for:', projectContext);
      const contextWithDetails = { ...projectContext, details: projectDetails };
      const result = await generateProjectRecommendation(contextWithDetails, standards);
      setRecommendation(result);
      console.log('✅ Recommendations generated');
    } catch (err) {
      console.error('❌ Error generating recommendation:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate recommendation');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  const handleCopyToClipboard = () => {
    if (!recommendation) return;
    
    const text = `
PROJECT MANAGEMENT INSIGHTS DASHBOARD

Project Context:
- Type: ${projectContext.type}
- Scale: ${projectContext.scale}
- Complexity: ${projectContext.complexity}

${recommendation.summary}

RECOMMENDED STANDARDS:
${recommendation.recommendedStandards.map(s => `- ${s.name}: ${s.reason}`).join('\n')}

PROCESS RECOMMENDATIONS:
${recommendation.processRecommendations.map(p => `
${p.phase}:
${p.recommendations.map(r => `  - ${r}`).join('\n')}
`).join('\n')}

Best Practices:
${recommendation.bestPractices.map(bp => `- ${bp}`).join('\n')}

Potential Challenges:
${recommendation.potentialChallenges.map(c => `- ${c}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    alert('✅ Recommendations copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900">
      <div className="pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <Link
              href="/library"
              className="inline-flex items-center gap-2 mb-6 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Library</span>
            </Link>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-stone-700 to-stone-800 rounded-xl flex items-center justify-center shadow-lg">
                <Lightbulb className="w-6 h-6 text-stone-50" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-stone-800 dark:text-stone-100">
                  Insights Dashboard
                </h1>
              </div>
            </div>
            <p className="text-lg text-stone-600 dark:text-stone-300 max-w-3xl">
              Get AI-powered recommendations on which PM standard and processes best fit your project
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="space-y-8">
        {/* Project Context Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <ProjectContextSelector
            context={projectContext}
            onChange={setProjectContext}
            projectDetails={projectDetails}
            onDetailsChange={setProjectDetails}
          />
        </motion.div>

        {/* Generate Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <button
            onClick={handleGenerateRecommendation}
            disabled={!projectContext.type || !projectContext.scale || !projectContext.complexity || isGenerating}
            className="px-8 py-4 bg-gradient-to-r from-stone-700 to-stone-800 hover:from-stone-800 hover:to-stone-900 text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 shadow-lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Insights...
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                Generate Recommendations
              </>
            )}
          </button>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-red-50 dark:bg-red-900/10 border-2 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 px-6 py-5 rounded-xl text-center shadow-lg"
            >
              <p className="font-semibold text-lg">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State with Skeleton */}
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <InsightsSkeleton />
          </motion.div>
        )}

        {/* Recommendation Results */}
        {recommendation && !isGenerating && (
          <>
        {/* Export Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end gap-4"
        >
          <button
            onClick={handleCopyToClipboard}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-700 transition-all font-medium border-2 border-stone-300 dark:border-stone-700 shadow-md hover:shadow-lg"
          >
            <Copy className="w-4 h-4" />
            Copy to Clipboard
          </button>
          <button
            onClick={handleExportPDF}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-stone-700 to-stone-800 hover:from-stone-800 hover:to-stone-900 text-white rounded-lg hover:shadow-xl transition-all font-medium shadow-lg"
          >
            <Download className="w-4 h-4" />
            Export as PDF
          </button>
        </motion.div>

            {/* Insights Summary */}
            <InsightsSummary 
              context={projectContext}
              recommendation={recommendation}
            />

            {/* Recommendation Display */}
            <RecommendationDisplay 
              recommendation={recommendation}
            />

            {/* Process Flow Visualization */}
            <ProcessFlowVisualization 
              recommendation={recommendation}
            />
          </>
        )}

        {/* Empty State */}
        {!recommendation && !isGenerating && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center py-20 bg-white dark:bg-stone-800 rounded-xl border-2 border-dashed border-stone-300 dark:border-stone-700 shadow-lg"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-stone-200 dark:bg-stone-700 rounded-full mb-6">
              <Lightbulb className="w-10 h-10 text-stone-600 dark:text-stone-300" />
            </div>
            <h3 className="text-2xl font-bold text-stone-800 dark:text-stone-100 mb-3">
              Start Your Analysis
            </h3>
            <p className="text-stone-600 dark:text-stone-400 text-lg max-w-lg mx-auto">
              Fill in your project details above and generate AI-powered recommendations
            </p>
          </motion.div>
        )}
        </div>
        </div>
      </div>
    </div>
  );
}
