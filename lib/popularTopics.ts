/**
 * Popular project management topics for search suggestions
 */

export const POPULAR_PM_TOPICS = [
  // Risk Management
  'risk management',
  'risk assessment',
  'risk identification',
  'risk analysis',
  'risk response',
  'risk monitoring',
  'risk mitigation',
  'risk register',
  
  // Stakeholder Management
  'stakeholder engagement',
  'stakeholder management',
  'stakeholder analysis',
  'stakeholder communication',
  'stakeholder identification',
  
  // Quality Management
  'quality management',
  'quality assurance',
  'quality control',
  'quality planning',
  'quality metrics',
  
  // Scope Management
  'scope management',
  'scope definition',
  'scope verification',
  'scope control',
  'work breakdown structure',
  'wbs',
  
  // Time Management
  'schedule management',
  'time management',
  'scheduling',
  'critical path',
  'milestone',
  'timeline',
  'duration estimation',
  
  // Cost Management
  'cost management',
  'cost estimation',
  'budget',
  'budgeting',
  'cost control',
  'earned value',
  
  // Resource Management
  'resource management',
  'resource allocation',
  'resource planning',
  'team management',
  'capacity planning',
  
  // Communication Management
  'communication management',
  'communication planning',
  'reporting',
  'project reporting',
  'status reporting',
  
  // Procurement Management
  'procurement',
  'procurement management',
  'contract management',
  'vendor management',
  'outsourcing',
  
  // Integration Management
  'integration management',
  'project integration',
  'project charter',
  'project plan',
  'project planning',
  
  // Change Management
  'change management',
  'change control',
  'change request',
  'configuration management',
  
  // Process Groups
  'initiating',
  'planning',
  'executing',
  'monitoring',
  'controlling',
  'closing',
  
  // Project Lifecycle
  'project lifecycle',
  'project phases',
  'project initiation',
  'project execution',
  'project closure',
  
  // Governance
  'governance',
  'project governance',
  'portfolio management',
  'programme management',
  'project board',
  
  // Benefits Management
  'benefits management',
  'benefits realization',
  'business case',
  'value management',
  
  // Agile & Methods
  'agile',
  'agile project management',
  'iterative development',
  'incremental delivery',
  'sprint',
  
  // Leadership & Team
  'leadership',
  'project leadership',
  'team development',
  'team building',
  'motivation',
  'conflict resolution',
  
  // Requirements
  'requirements management',
  'requirements gathering',
  'requirements analysis',
  'user requirements',
  
  // Issues & Problems
  'issue management',
  'problem solving',
  'decision making',
  'lessons learned',
  
  // Documentation
  'documentation',
  'project documentation',
  'records management',
  'knowledge management',
  
  // Strategy & Alignment
  'strategic alignment',
  'strategic planning',
  'organizational strategy',
  'portfolio alignment',
  
  // Performance
  'performance management',
  'performance measurement',
  'kpi',
  'key performance indicators',
  'metrics',
  
  // Delivery
  'project delivery',
  'deliverables',
  'acceptance criteria',
  'handover',
  
  // Methodology
  'project methodology',
  'project framework',
  'best practices',
  'standards',
  
  // Success Factors
  'success criteria',
  'success factors',
  'project success',
  'critical success factors',
];

/**
 * Get top suggested topics (most common/important)
 */
export function getTopTopics(count: number = 20): string[] {
  return POPULAR_PM_TOPICS.slice(0, count);
}

/**
 * Merge popular topics with extracted keywords
 */
export function getMergedTopics(extractedKeywords: string[]): string[] {
  const allTopics = new Set([
    ...POPULAR_PM_TOPICS,
    ...extractedKeywords,
  ]);
  
  return Array.from(allTopics).sort();
}
