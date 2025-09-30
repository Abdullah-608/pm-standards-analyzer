'use client';

import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Users, Zap, ChevronDown, Check } from 'lucide-react';
import { PROJECT_TYPES, PROJECT_SCALES, PROJECT_COMPLEXITIES, type ProjectContext } from '@/lib/insightsEngine';

interface ProjectContextSelectorProps {
  context: ProjectContext;
  onChange: (context: ProjectContext) => void;
  projectDetails: string;
  onDetailsChange: (details: string) => void;
}

interface CustomDropdownProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder: string;
  icon: React.ReactNode;
  label: string;
}

const CustomDropdown = memo(function CustomDropdown({ 
  value, 
  options, 
  onChange, 
  placeholder, 
  icon,
  label 
}: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2 flex items-center gap-2">
        {icon}
        {label}
      </label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-900/50 border border-stone-300 dark:border-stone-600 rounded-lg text-left flex items-center justify-between hover:border-stone-400 dark:hover:border-stone-500 transition-colors"
      >
        <span className={`text-sm font-medium ${value ? 'text-stone-900 dark:text-stone-100' : 'text-stone-500 dark:text-stone-400'}`}>
          {value || placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 text-stone-500 dark:text-stone-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute z-20 w-full mt-2 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-600 rounded-lg shadow-xl max-h-60 overflow-auto"
            >
              {options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm hover:bg-stone-100 dark:hover:bg-stone-700/50 transition-colors flex items-center justify-between group"
                >
                  <span className={`${value === option ? 'text-purple-600 dark:text-purple-400 font-semibold' : 'text-stone-700 dark:text-stone-300'}`}>
                    {option}
                  </span>
                  {value === option && (
                    <Check className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  )}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
});

const ProjectContextSelector = memo(function ProjectContextSelector({ 
  context, 
  onChange,
  projectDetails,
  onDetailsChange 
}: ProjectContextSelectorProps) {
  return (
    <div className="bg-white dark:bg-stone-800 rounded-xl border-2 border-stone-300 dark:border-stone-700 p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-6 flex items-center gap-3 border-b-2 border-stone-300 dark:border-stone-600 pb-4">
        <Briefcase className="w-6 h-6" />
        Define Your Project Context
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CustomDropdown
          value={context.type}
          options={PROJECT_TYPES}
          onChange={(value) => onChange({ ...context, type: value })}
          placeholder="Select project type..."
          icon={<Briefcase className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
          label="Project Type"
        />

        <CustomDropdown
          value={context.scale}
          options={PROJECT_SCALES}
          onChange={(value) => onChange({ ...context, scale: value })}
          placeholder="Select scale..."
          icon={<Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
          label="Project Scale"
        />

        <CustomDropdown
          value={context.complexity}
          options={PROJECT_COMPLEXITIES}
          onChange={(value) => onChange({ ...context, complexity: value })}
          placeholder="Select complexity..."
          icon={<Zap className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
          label="Complexity Level"
        />
      </div>

      {/* Project Details Input */}
      <div className="mt-6">
        <label className="block text-sm font-semibold text-stone-700 dark:text-stone-300 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Project Details (Optional)
          </div>
          <span className="text-xs text-stone-500 dark:text-stone-400 font-normal">
            Provide additional context about your project for more tailored recommendations
          </span>
        </label>
        <textarea
          value={projectDetails}
          onChange={(e) => onDetailsChange(e.target.value)}
          placeholder="Example: We're building a mobile banking app with 15 developers over 8 months. The project involves integration with legacy systems and has strict regulatory requirements..."
          className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-900 border-2 border-stone-300 dark:border-stone-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-600 focus:border-transparent text-stone-900 dark:text-stone-100 placeholder-stone-400 resize-y min-h-[120px] shadow-sm"
          rows={5}
        />
        <div className="flex items-start gap-2 mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-300 dark:border-blue-700 rounded-lg">
          <span className="text-blue-600 dark:text-blue-400">💡</span>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            Adding project details helps the AI provide more specific and relevant recommendations
          </p>
        </div>
      </div>

      {context.type && context.scale && context.complexity && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-300 dark:border-green-700 rounded-lg"
        >
          <p className="text-sm text-green-700 dark:text-green-300 font-medium">
            ✓ Project context defined: <span className="font-bold">{context.type}</span>, {context.scale.split('(')[0].trim()}, {context.complexity.split('(')[0].trim()} complexity
          </p>
          {projectDetails && (
            <p className="text-xs text-green-600 dark:text-green-400 mt-2">
              ✓ Additional details provided ({projectDetails.length} characters)
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
});

export default ProjectContextSelector;
