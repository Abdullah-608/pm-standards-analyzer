'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Lightbulb, TrendingUp, Download, Copy, Loader2, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import InsightsSummary from '@/components/insights/InsightsSummary';
import RecommendationDisplay from '@/components/insights/RecommendationDisplay';
import ProcessFlowVisualization from '@/components/insights/ProcessFlowVisualization';
import { InsightsSkeleton } from '@/components/insights/SkeletonLoading';
import { generateProjectRecommendation, type ProjectContext, type ProjectRecommendation } from '@/lib/insightsEngine';
import type { StructuredStandard } from '@/types/standards';

const projectTypes = [
  { id: 'software', label: 'Software Development', icon: '💻', description: 'Building applications or systems' },
  { id: 'construction', label: 'Construction', icon: '🏗️', description: 'Building or infrastructure projects' },
  { id: 'marketing', label: 'Marketing Campaign', icon: '📢', description: 'Marketing or promotional initiatives' },
  { id: 'research', label: 'Research & Development', icon: '🔬', description: 'Innovation and research projects' },
];

const projectScales = [
  { id: 'small', label: 'Small', icon: '📦', description: '< 10 people, < 6 months' },
  { id: 'medium', label: 'Medium', icon: '📊', description: '10-50 people, 6-12 months' },
  { id: 'large', label: 'Large', icon: '🏢', description: '50+ people, 1+ years' },
  { id: 'enterprise', label: 'Enterprise', icon: '🌐', description: 'Multi-team, multi-year' },
];

const complexityLevels = [
  { id: 'low', label: 'Low', icon: '🟢', description: 'Clear requirements, stable scope' },
  { id: 'medium', label: 'Medium', icon: '🟡', description: 'Some unknowns, moderate risks' },
  { id: 'high', label: 'High', icon: '🔴', description: 'Complex dependencies, high uncertainty' },
  { id: 'very-high', label: 'Very High', icon: '⚫', description: 'Critical, highly regulated' },
];

export default function InsightsPage() {
  const [standards, setStandards] = useState<StructuredStandard[]>([]);
  const [currentStep, setCurrentStep] = useState(0); // 0: intro, 1-3: questions, 4: details, 5: results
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

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const selectType = (type: string) => {
    setProjectContext({ ...projectContext, type });
    setTimeout(() => nextStep(), 300);
  };

  const selectScale = (scale: string) => {
    setProjectContext({ ...projectContext, scale });
    setTimeout(() => nextStep(), 300);
  };

  const selectComplexity = (complexity: string) => {
    setProjectContext({ ...projectContext, complexity });
    setTimeout(() => nextStep(), 300);
  };

  const handleGenerate = async () => {
    setCurrentStep(5);
    setIsGenerating(true);
    setError(null);

    try {
      const contextWithDetails = { ...projectContext, details: projectDetails };
      const result = await generateProjectRecommendation(contextWithDetails, standards);
      setRecommendation(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate recommendation');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex flex-col">
      {/* Fixed Header with Progress */}
      <div className="bg-card border-b border-border px-6 py-4 sticky top-0 z-10 backdrop-blur-sm bg-card/95">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/library"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">AI Insights</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-2 flex-1 rounded-full transition-all ${
                  step <= currentStep ? 'bg-primary' : 'bg-secondary'
                }`}
              />
            ))}
          </div>
          <div className="mt-2 text-center">
            <span className="text-xs text-muted-foreground font-medium">
              Step {Math.min(currentStep + 1, 5)} of 5
            </span>
          </div>
        </div>
      </div>

      {/* Main Content - Wizard Steps */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className={`${currentStep === 5 ? 'w-full max-w-[1800px]' : 'container max-w-4xl'} mx-auto`}>
          <AnimatePresence mode="wait">
            {/* Step 0: Welcome */}
            {currentStep === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
                  <Lightbulb className="w-12 h-12 text-primary-foreground" />
              </div>
                <h1 className="text-5xl font-bold text-foreground mb-4">
                  Welcome to AI Insights
                </h1>
                <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                  Answer a few quick questions about your project, and we'll recommend the best PM standard and processes for you
                </p>
                <button
                  onClick={nextStep}
                  className="px-12 py-5 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl font-bold text-xl hover:shadow-2xl transition-all flex items-center gap-3 mx-auto"
                >
                  Get Started
                  <ArrowRight className="w-6 h-6" />
                </button>
                <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Takes 2 minutes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>AI-Powered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Actionable Results</span>
              </div>
            </div>
          </motion.div>
            )}

            {/* Step 1: Project Type */}
            {currentStep === 1 && (
        <motion.div
                key="type"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    What type of project are you managing?
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Select the category that best describes your project
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {projectTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => selectType(type.id)}
                      className={`p-8 rounded-2xl border-2 transition-all text-left hover:shadow-xl hover:scale-105 ${
                        projectContext.type === type.id
                          ? 'bg-primary border-primary text-primary-foreground'
                          : 'bg-card border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-5xl mb-4">{type.icon}</div>
                      <h3 className="text-2xl font-bold mb-2">{type.label}</h3>
                      <p className={projectContext.type === type.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}>
                        {type.description}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={prevStep}
                    className="px-6 py-3 bg-secondary text-foreground rounded-xl font-medium hover:bg-primary/20 transition-all flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                </div>
        </motion.div>
            )}

            {/* Step 2: Project Scale */}
            {currentStep === 2 && (
        <motion.div
                key="scale"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    What's the scale of your project?
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    This helps us recommend the right level of formality
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {projectScales.map((scale) => (
                    <button
                      key={scale.id}
                      onClick={() => selectScale(scale.id)}
                      className={`p-8 rounded-2xl border-2 transition-all text-left hover:shadow-xl hover:scale-105 ${
                        projectContext.scale === scale.id
                          ? 'bg-primary border-primary text-primary-foreground'
                          : 'bg-card border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-5xl mb-4">{scale.icon}</div>
                      <h3 className="text-2xl font-bold mb-2">{scale.label}</h3>
                      <p className={projectContext.scale === scale.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}>
                        {scale.description}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between mt-8">
          <button
                    onClick={prevStep}
                    className="px-6 py-3 bg-secondary text-foreground rounded-xl font-medium hover:bg-primary/20 transition-all flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Complexity */}
            {currentStep === 3 && (
              <motion.div
                key="complexity"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    How complex is your project?
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Consider dependencies, risks, and unknowns
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {complexityLevels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => selectComplexity(level.id)}
                      className={`p-8 rounded-2xl border-2 transition-all text-left hover:shadow-xl hover:scale-105 ${
                        projectContext.complexity === level.id
                          ? 'bg-primary border-primary text-primary-foreground'
                          : 'bg-card border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-5xl mb-4">{level.icon}</div>
                      <h3 className="text-2xl font-bold mb-2">{level.label}</h3>
                      <p className={projectContext.complexity === level.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}>
                        {level.description}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={prevStep}
                    className="px-6 py-3 bg-secondary text-foreground rounded-xl font-medium hover:bg-primary/20 transition-all flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
          </button>
                </div>
        </motion.div>
            )}

            {/* Step 4: Project Details (Optional) */}
            {currentStep === 4 && (
            <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    Any additional details? (Optional)
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Tell us more about your project for better recommendations
                  </p>
                </div>

                <div className="bg-card rounded-2xl border-2 border-border p-8 shadow-xl">
                  <textarea
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    placeholder="e.g., We're building a mobile app for healthcare with strict compliance requirements..."
                    className="w-full h-48 p-4 bg-background border-2 border-border rounded-xl text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                  />
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={prevStep}
                    className="px-6 py-3 bg-secondary text-foreground rounded-xl font-medium hover:bg-primary/20 transition-all flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    onClick={handleGenerate}
                    className="px-12 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center gap-3"
                  >
                    <Sparkles className="w-5 h-5" />
                    Generate Insights
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
            </motion.div>
          )}

            {/* Step 5: Results */}
            {currentStep === 5 && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                {isGenerating && <InsightsSkeleton />}

                {error && (
                  <div className="bg-red-50 border-2 border-red-300 text-red-700 px-6 py-4 rounded-xl flex items-center gap-3 max-w-4xl mx-auto">
                    <AlertCircle className="w-5 h-5" />
                    <p className="font-medium">{error}</p>
                  </div>
                )}

                {recommendation && !isGenerating && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-6xl mx-auto space-y-6"
                  >
                    {/* Report Header Card */}
                    <div className="bg-gradient-to-br from-primary via-accent to-primary rounded-3xl p-8 shadow-2xl text-primary-foreground relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-foreground/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                      
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-primary-foreground/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                              <Sparkles className="w-8 h-8" />
                            </div>
                            <div>
                              <h1 className="text-3xl font-bold mb-2">AI-Powered Analysis Report</h1>
                              <p className="text-primary-foreground/90 text-lg">
                                {projectContext.type} • {projectContext.scale} • {projectContext.complexity} complexity
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={handleCopyToClipboard}
                              className="p-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-xl transition-all backdrop-blur-sm"
                              title="Copy to clipboard"
                            >
                              <Copy className="w-5 h-5" />
                            </button>
                            <button
                              onClick={handleExportPDF}
                              className="p-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-xl transition-all backdrop-blur-sm"
                              title="Export as PDF"
                            >
                              <Download className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4">
                            <div className="text-2xl font-bold">{recommendation.recommendedStandards.length}</div>
                            <div className="text-sm text-primary-foreground/80">Recommended Standards</div>
                          </div>
                          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4">
                            <div className="text-2xl font-bold">{recommendation.processRecommendations.length}</div>
                            <div className="text-sm text-primary-foreground/80">Process Phases</div>
                          </div>
                          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4">
                            <div className="text-2xl font-bold">{recommendation.bestPractices.length}</div>
                            <div className="text-sm text-primary-foreground/80">Best Practices</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Main Content Sections */}
                    <div className="space-y-6">
                      {/* Executive Summary Card */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-card rounded-2xl border-2 border-border shadow-lg p-8"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <h2 className="text-2xl font-bold text-foreground">Executive Summary</h2>
                        </div>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {recommendation.summary}
                        </p>
                      </motion.div>

                      {/* Recommended Standards Grid */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                          <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-primary-foreground" />
                          </div>
                          Recommended PM Standards
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                          {recommendation.recommendedStandards.map((standard, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 + idx * 0.1 }}
                              className="bg-gradient-to-br from-card to-secondary rounded-2xl border-2 border-primary/30 p-6 shadow-lg hover:shadow-xl transition-shadow"
                            >
                              <div className="flex items-start justify-between mb-4">
                                <h3 className="font-bold text-xl text-foreground">{standard.name}</h3>
                                <div className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                                  {standard.fitScore}%
                                </div>
                              </div>
                              <p className="text-muted-foreground mb-4">{standard.reason}</p>
                              <div className="pt-4 border-t border-border">
                                <p className="text-sm text-primary font-medium">
                                  <span className="text-muted-foreground">Primary Use:</span> {standard.primaryUse}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      {/* Process Recommendations Timeline */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-card rounded-2xl border-2 border-border shadow-lg p-8"
                      >
                        <div className="flex items-center gap-3 mb-8">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <h2 className="text-2xl font-bold text-foreground">Process Recommendations</h2>
                        </div>
                        
                        <div className="space-y-6">
                          {recommendation.processRecommendations.map((phase, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + idx * 0.1 }}
                              className="relative"
                            >
                              {/* Timeline connector */}
                              {idx < recommendation.processRecommendations.length - 1 && (
                                <div className="absolute left-6 top-14 w-0.5 h-full bg-gradient-to-b from-primary to-accent"></div>
                              )}
                              
                              <div className="flex gap-4">
                                {/* Phase number badge */}
                                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg z-10">
                                  {idx + 1}
                                </div>
                                
                                {/* Phase content */}
                                <div className="flex-1 bg-background rounded-xl border border-border p-6 hover:border-primary/40 transition-colors">
                                  <div className="flex items-start justify-between mb-4">
                                    <h3 className="font-bold text-xl text-foreground">{phase.phase}</h3>
                                    <span className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                                      {phase.standardReference}
                                    </span>
                                  </div>
                                  <ul className="space-y-3">
                                    {phase.recommendations.map((rec, i) => (
                                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                        <span className="leading-relaxed">{rec}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      {/* Best Practices & Challenges Grid */}
                      <div className="grid lg:grid-cols-2 gap-6">
                        {/* Best Practices */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                          className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-2xl border-2 border-green-200 dark:border-green-800 p-8 shadow-lg"
                        >
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                              <Lightbulb className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-foreground">Best Practices</h2>
                          </div>
                          <div className="space-y-3">
                            {recommendation.bestPractices.map((practice, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 + idx * 0.05 }}
                                className="flex items-start gap-3"
                              >
                                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                                <span className="text-muted-foreground leading-relaxed">{practice}</span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>

                        {/* Potential Challenges */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.7 }}
                          className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-2xl border-2 border-red-200 dark:border-red-800 p-8 shadow-lg"
                        >
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                              <AlertCircle className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-foreground">Potential Challenges</h2>
                          </div>
                          <div className="space-y-3">
                            {recommendation.potentialChallenges.map((challenge, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8 + idx * 0.05 }}
                                className="flex items-start gap-3"
                              >
                                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                                <span className="text-muted-foreground leading-relaxed">{challenge}</span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      </div>

                      {/* Action Button */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        className="flex justify-center pt-8"
                      >
                        <button
                          onClick={() => {
                            setCurrentStep(0);
                            setRecommendation(null);
                            setProjectContext({ type: '', scale: '', complexity: '', details: '' });
                            setProjectDetails('');
                          }}
                          className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center gap-3"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Start New Analysis
                        </button>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
