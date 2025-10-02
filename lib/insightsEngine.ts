/**
 * AI-powered recommendation engine for project management insights
 */

import type { StructuredStandard } from '@/types/standards';

export interface ProjectContext {
  type: string; // IT, Construction, R&D, etc.
  scale: string; // Small, Medium, Large
  complexity: string; // Low, Medium, High
  details?: string; // Optional additional project details
}

export interface ProjectRecommendation {
  summary: string;
  recommendedStandards: {
    name: string;
    standardId: string;
    reason: string;
    fitScore: number; // 1-100
    primaryUse: string;
  }[];
  processRecommendations: {
    phase: string;
    recommendations: string[];
    standardReference: string;
    pageReferences: { standardId: string; page: number; title: string }[];
  }[];
  bestPractices: string[];
  potentialChallenges: string[];
  tailoringGuidance: string;
}

const GEMINI_API_KEY = 'AIzaSyB4HuxgBD8i1QUIdHHBa07CfqAuZgddJTw';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';

/**
 * Generate project-specific recommendations using Gemini AI
 */
/**
 * Call Gemini API with retry logic
 */
async function callGeminiWithRetry(
  prompt: string,
  maxRetries: number = 3,
  delayMs: number = 2000
): Promise<{ candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8192,
          responseMimeType: 'application/json',
        },
      };

      console.log('📤 Sending to Gemini API (insightsEngine.ts):');
      console.log('Prompt length:', prompt.length, 'characters');
      console.log('Full prompt:', prompt);
      console.log('Request body:', JSON.stringify(requestBody, null, 2));

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        return await response.json();
      }

      const errorData = await response.json();
      const errorMessage = errorData.error?.message || response.statusText;

      if (errorMessage.includes('overloaded') || errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
        if (attempt < maxRetries) {
          console.log(`⚠️ Gemini overloaded, retrying in ${delayMs * attempt}ms (attempt ${attempt}/${maxRetries})...`);
          await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
          continue;
        }
      }

      throw new Error(`Gemini API error: ${errorMessage}`);
    } catch (error) {
      if (attempt === maxRetries) throw error;
      console.log(`⚠️ Request failed, retrying in ${delayMs * attempt}ms...`);
      await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
    }
  }
  throw new Error('Failed after multiple attempts');
}

export async function generateProjectRecommendation(
  context: ProjectContext,
  standards: StructuredStandard[]
): Promise<ProjectRecommendation> {
  try {
    const prompt = buildRecommendationPrompt(context, standards);

    console.log('🤖 Calling Gemini API for insights...');
    const data = await callGeminiWithRetry(prompt);
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error('No response from Gemini API');
    }

    console.log('🤖 Raw Gemini response:', generatedText.substring(0, 300) + '...');

    // Parse JSON response
    let cleanedText = generatedText.trim();
    
    // Remove markdown code blocks
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/^```json\n?/, '').replace(/\n?```$/, '');
    } else if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/^```\n?/, '').replace(/\n?```$/, '');
    }
    
    // Extract JSON
    const firstBrace = cleanedText.indexOf('{');
    const lastBrace = cleanedText.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      cleanedText = cleanedText.substring(firstBrace, lastBrace + 1);
    }

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('❌ JSON Parse Error:', parseError);
      console.error('❌ Problematic JSON (first 500 chars):', cleanedText.substring(0, 500));
      console.error('❌ Problematic JSON (around error):', cleanedText.substring(3300, 3400));
      
      // Try to repair JSON
      let repairedText = cleanedText;
      
      // Remove trailing commas
      repairedText = repairedText.replace(/,(\s*[}\]])/g, '$1');
      
      // Fix common issues
      repairedText = repairedText
        .replace(/,\s*}/g, '}')  // Remove trailing commas before }
        .replace(/,\s*]/g, ']')  // Remove trailing commas before ]
        .replace(/}\s*{/g, '},{') // Add missing commas between objects
        .replace(/]\s*\[/g, '],[') // Add missing commas between arrays
        .replace(/"\s*\n\s*"/g, '",\n"'); // Add missing commas between string properties
      
      // Try to close incomplete structures
      const openBraces = (repairedText.match(/{/g) || []).length;
      const closeBraces = (repairedText.match(/}/g) || []).length;
      const openBrackets = (repairedText.match(/\[/g) || []).length;
      const closeBrackets = (repairedText.match(/]/g) || []).length;
      
      if (closeBrackets < openBrackets) {
        repairedText += '\n  ]'.repeat(openBrackets - closeBrackets);
      }
      if (closeBraces < openBraces) {
        repairedText += '\n}'.repeat(openBraces - closeBraces);
      }
      
      try {
        parsedResponse = JSON.parse(repairedText);
        console.log('✅ JSON repair successful!');
      } catch (repairError) {
        console.error('❌ JSON repair failed:', repairError);
        console.error('❌ Full JSON:', cleanedText);
        
        // Return a fallback response to avoid breaking the UI
        return {
          summary: "We encountered an issue generating your specific recommendations. Please try again with different project details, or simplify your description.",
          recommendedStandards: [
            {
              name: "PMBOK 7th Edition",
              standardId: "pmbok",
              reason: "Flexible, principle-based approach suitable for most project types",
              fitScore: 75,
              primaryUse: "General project management guidance"
            }
          ],
          processRecommendations: [
            {
              phase: "Project Initiation",
              recommendations: [
                "Define project objectives and success criteria",
                "Identify key stakeholders and their expectations",
                "Establish project governance structure"
              ],
              standardReference: "PMBOK",
              pageReferences: []
            },
            {
              phase: "Planning",
              recommendations: [
                "Develop comprehensive project plan",
                "Define scope, schedule, and budget",
                "Identify and assess risks"
              ],
              standardReference: "PMBOK",
              pageReferences: []
            }
          ],
          bestPractices: [
            "Maintain regular communication with stakeholders",
            "Document all key decisions and changes",
            "Conduct regular progress reviews",
            "Manage risks proactively"
          ],
          potentialChallenges: [
            "Scope creep - Implement strong change control",
            "Resource constraints - Plan for contingencies",
            "Communication gaps - Establish clear channels"
          ],
          tailoringGuidance: "Adapt these recommendations based on your specific project context, organizational culture, and stakeholder needs. Please try generating again for more specific guidance."
        } as ProjectRecommendation;
      }
    }

    return parsedResponse as ProjectRecommendation;
  } catch (error) {
    console.error('Recommendation engine error:', error);
    
    // Return fallback instead of throwing
    return {
      summary: "Unable to generate recommendations at this time. This may be due to a temporary issue with the AI service.",
      recommendedStandards: [
        {
          name: "PMBOK 7th Edition",
          standardId: "pmbok",
          reason: "Industry-standard project management framework",
          fitScore: 70,
          primaryUse: "General guidance"
        }
      ],
      processRecommendations: [
        {
          phase: "General Project Management",
          recommendations: [
            "Please try again with a clearer project description",
            "Consider breaking down your project details into specific areas",
            "Ensure your project type matches one of the available categories"
          ],
          standardReference: "System",
          pageReferences: []
        }
      ],
      bestPractices: [
        "Try generating recommendations again",
        "Provide more specific project details",
        "Check your internet connection"
      ],
      potentialChallenges: [
        "AI service may be temporarily unavailable",
        "Try again in a few moments"
      ],
      tailoringGuidance: "Please try again to get personalized recommendations."
    } as ProjectRecommendation;
  }
}

/**
 * Build comprehensive prompt for Gemini
 */
function buildRecommendationPrompt(context: ProjectContext, standards: StructuredStandard[]): string {
  // Extract key sections from each standard for context
  const standardOverviews = standards.map(standard => {
    const overview = standard.chapters.slice(0, 3).map(ch => ({
      title: ch.title,
      sections: ch.sections?.slice(0, 2).map(s => s.title) || []
    }));

    return `
**${standard.shortName}**:
${overview.map(ch => `- ${ch.title}\n  ${ch.sections.map(s => `  • ${s}`).join('\n')}`).join('\n')}
`;
  }).join('\n\n');

  const projectDescription = context.details || `${context.type} project`;
  
  return `You are an expert project management consultant. A user needs help with their project:

${context.details ? `**THE PROJECT:**\n${context.details}\n` : ''}

**Project Characteristics:**
- Type: ${context.type}
- Scale: ${context.scale}  
- Complexity: ${context.complexity}

**Available PM Standards:**
${standardOverviews}

${context.details ? `
CRITICAL INSTRUCTIONS:
1. Your entire response must be SPECIFIC to: "${context.details}"
2. Reference the exact industry/domain/app mentioned (e.g., if they say "skin care app", mention skincare, beauty, e-commerce in your response)
3. Every recommendation should relate to their SPECIFIC project, not generic projects
4. Use industry-specific terminology from their domain
5. Give examples relevant to their exact use case

` : ''}

Provide a recommendation that is 100% TAILORED to "${projectDescription}".

Analyze:

1. **Which standard(s) are BEST FIT** for this specific project context
   - Explain WHY each recommended standard fits
   - Give a fit score (1-100) for each standard
   - Explain primary use case for each

2. **PROCESS RECOMMENDATIONS** by project phase:
   - Initiating: Which standard's approach to use and why
   - Planning: Specific processes and techniques
   - Executing: Best practices from which standard
   - Monitoring & Controlling: Recommended approaches
   - Closing: Closure processes to follow

3. **BEST PRACTICES** for this project type/scale/complexity:
   - List 5-7 specific best practices
   - Reference which standard(s) recommend each practice

4. **POTENTIAL CHALLENGES** and how to mitigate them:
   - List 3-5 challenges specific to this project context
   - Suggest mitigation strategies from the standards

5. **TAILORING GUIDANCE**:
   - How to adapt the recommended standard(s) for this specific context
   - What to emphasize, what to simplify

CRITICAL JSON FORMATTING RULES:
- Return ONLY valid, parseable JSON
- NO markdown code blocks or explanatory text
- NO trailing commas anywhere (especially before } or ])
- Use double quotes for all strings
- Escape any quotes inside strings with backslash
- Start response directly with {
- End response with }
- Every property must have a comma EXCEPT the last one in each object/array

Required JSON structure:
{
  "summary": "2-3 sentence executive summary of recommendations",
  "recommendedStandards": [
    {
      "name": "PMBOK 7th Edition",
      "standardId": "pmbok",
      "reason": "Detailed explanation of why this fits",
      "fitScore": 85,
      "primaryUse": "For X, Y, Z aspects of the project"
    }
  ],
  "processRecommendations": [
    {
      "phase": "Initiating",
      "recommendations": [
        "Specific recommendation 1",
        "Specific recommendation 2"
      ],
      "standardReference": "PMBOK",
      "pageReferences": [
        {
          "standardId": "pmbok",
          "page": 51,
          "title": "Project Initiation"
        }
      ]
    }
  ],
  "bestPractices": [
    "Best practice 1 with standard reference",
    "Best practice 2 with standard reference"
  ],
  "potentialChallenges": [
    "Challenge 1 and mitigation strategy",
    "Challenge 2 and mitigation strategy"
  ],
  "tailoringGuidance": "Comprehensive guidance on how to tailor the standard(s)"
}

Return the JSON now:`;
}

/**
 * Get project type options
 */
export const PROJECT_TYPES = [
  'IT / Software Development',
  'Construction / Infrastructure',
  'Research & Development',
  'Event Management',
  'Product Launch',
  'Organizational Change',
  'Marketing Campaign',
  'Manufacturing',
  'Healthcare / Medical',
  'Financial Services',
  'Education / Training',
  'Government / Public Sector',
];

/**
 * Get project scale options
 */
export const PROJECT_SCALES = [
  'Small (< $100K, < 5 people, < 3 months)',
  'Medium ($100K-$1M, 5-20 people, 3-12 months)',
  'Large ($1M-$10M, 20-100 people, 1-3 years)',
  'Enterprise ($10M+, 100+ people, 3+ years)',
];

/**
 * Get complexity options
 */
export const PROJECT_COMPLEXITIES = [
  'Low (Simple, well-defined, few dependencies)',
  'Medium (Some uncertainty, moderate dependencies)',
  'High (High uncertainty, many dependencies, novel approaches)',
  'Very High (Cutting-edge, highly uncertain, complex stakeholder landscape)',
];
