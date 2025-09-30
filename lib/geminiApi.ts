/**
 * Gemini API integration for AI-powered comparison analysis
 */

import type { SearchResult } from './searchUtils';

export interface GeminiComparison {
  similarities: ComparisonInsight[];
  differences: ComparisonInsight[];
  unique: ComparisonInsight[];
  summary: string;
}

export interface ComparisonInsight {
  text: string;
  type: 'similar' | 'different' | 'unique';
  sources: {
    standardId: string;
    standardName: string;
    page: number;
    chapterTitle: string;
    sectionTitle: string;
  }[];
  highlightedText?: string;
}

const GEMINI_API_KEY = 'AIzaSyB4HuxgBD8i1QUIdHHBa07CfqAuZgddJTw';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';

/**
 * Build efficient prompt for Gemini comparison
 */
function buildComparisonPrompt(query: string, results: SearchResult[]): string {
  // Group results by standard
  const byStandard = results.reduce((acc, result) => {
    const stdId = result.standardId;
    if (!acc[stdId]) {
      acc[stdId] = [];
    }
    acc[stdId].push(result);
    return acc;
  }, {} as Record<string, SearchResult[]>);

  const standardSections = Object.entries(byStandard).map(([, sections]) => {
    const standardName = sections[0].standardName;
    const sectionsText = sections.map((s, i) => `
**Section ${i + 1}: ${s.section.title}** (Page ${s.page})
${s.section.content?.slice(0, 2).map((p: { text: string }) => p.text).join(' ').substring(0, 800)}...
`).join('\n');

    return `## ${standardName}\n${sectionsText}`;
  }).join('\n\n');

  return `You are an expert in project management standards. Compare the following sections from different standards on the topic: "${query}"

${standardSections}

Provide a COMPREHENSIVE and DETAILED analysis:

1. **COMMON CONCEPTS** (Find 3-5 similarities)
   - Identify concepts, principles, or practices that appear across multiple standards
   - Explain HOW they are similar and WHY this matters
   - Provide specific examples and quotes from the content
   - Cite which standards share this concept

2. **DIFFERENT APPROACHES** (Find 3-5 differences)
   - Identify where standards take different approaches to the same topic
   - Explain the specific differences in methodology, focus, or implementation
   - Provide concrete examples showing the contrast
   - Explain the implications of these differences
   - Cite specific standards for each approach

3. **UNIQUE INSIGHTS** (Find 2-4 unique concepts)
   - Identify concepts that appear in ONLY ONE standard
   - Explain what makes this concept unique and valuable
   - Describe how this adds to the standard's distinctive approach
   - Provide specific examples from the content

4. **SUMMARY** - A comprehensive overview (3-5 sentences) explaining:
   - Overall alignment or divergence between standards
   - Key takeaways for practitioners
   - When to use each standard's approach

CRITICAL JSON FORMATTING RULES:
- Return ONLY valid, parseable JSON
- NO markdown code blocks (no \`\`\`json)
- NO trailing commas in arrays or objects
- NO comments in the JSON
- Use double quotes for all strings
- Start response directly with {

Required JSON structure:
{
  "similarities": [
    {
      "text": "Description of the common concept",
      "highlightedText": "Key phrase or sentence that appears across standards",
      "sources": ["PMBOK", "PRINCE2"]
    }
  ],
  "differences": [
    {
      "text": "Description of the difference",
      "highlightedText": "Key phrase showing the difference",
      "sources": ["ISO 21500"]
    }
  ],
  "unique": [
    {
      "text": "Description of unique concept",
      "highlightedText": "Key unique phrase",
      "sources": ["PMBOK"]
    }
  ],
  "summary": "Overall comparison summary"
}

Return the JSON now:`;
}

/**
 * Call Gemini API with retry logic for rate limiting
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

      console.log('📤 Sending to Gemini API (geminiApi.ts):');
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

      // Check if it's a rate limit error
      if (errorMessage.includes('overloaded') || errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
        if (attempt < maxRetries) {
          console.log(`⚠️ Gemini overloaded, retrying in ${delayMs}ms (attempt ${attempt}/${maxRetries})...`);
          await new Promise(resolve => setTimeout(resolve, delayMs * attempt)); // Exponential backoff
          continue;
        }
      }

      throw new Error(`Gemini API error: ${errorMessage}`);
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }
      console.log(`⚠️ Request failed, retrying in ${delayMs}ms (attempt ${attempt}/${maxRetries})...`);
      await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
    }
  }
  throw new Error('Failed to connect to Gemini API after multiple attempts');
}

/**
 * Call Gemini API for comparison analysis
 */
export async function compareWithGemini(
  query: string,
  results: SearchResult[]
): Promise<GeminiComparison> {
  try {
    const prompt = buildComparisonPrompt(query, results);

    console.log('🤖 Calling Gemini API...');
    const data = await callGeminiWithRetry(prompt);
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error('No response from Gemini API');
    }

    console.log('🤖 Raw Gemini response:', generatedText.substring(0, 500) + '...');

    // Parse JSON response (remove markdown code blocks if present)
    let cleanedText = generatedText.trim();
    
    // Remove markdown code blocks
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/^```json\n?/, '').replace(/\n?```$/, '');
    } else if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/^```\n?/, '').replace(/\n?```$/, '');
    }
    
    // Remove any text before the first { and after the last }
    const firstBrace = cleanedText.indexOf('{');
    const lastBrace = cleanedText.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      cleanedText = cleanedText.substring(firstBrace, lastBrace + 1);
    }

    console.log('🧹 Cleaned JSON:', cleanedText.substring(0, 300) + '...');

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('❌ JSON Parse Error:', parseError);
      console.error('📄 Full cleaned text length:', cleanedText.length);
      
      // Try to repair incomplete JSON by adding missing closing brackets
      let repairedText = cleanedText;
      
      // Count open and close braces/brackets
      const openBraces = (repairedText.match(/{/g) || []).length;
      const closeBraces = (repairedText.match(/}/g) || []).length;
      const openBrackets = (repairedText.match(/\[/g) || []).length;
      const closeBrackets = (repairedText.match(/]/g) || []).length;
      
      console.log('🔧 Attempting to repair JSON...', { openBraces, closeBraces, openBrackets, closeBrackets });
      
      // Add missing closing brackets
      if (closeBrackets < openBrackets) {
        repairedText += '\n  ]'.repeat(openBrackets - closeBrackets);
      }
      if (closeBraces < openBraces) {
        repairedText += '\n}'.repeat(openBraces - closeBraces);
      }
      
      try {
        parsedResponse = JSON.parse(repairedText);
        console.log('✅ Successfully repaired JSON!');
      } catch {
        console.error('❌ Could not repair JSON');
        throw new Error(`Failed to parse Gemini response as JSON: ${parseError instanceof Error ? parseError.message : 'Unknown error'}. Response may be too long or malformed.`);
      }
    }

    // Enrich with actual page references from results
    const enrichedComparison: GeminiComparison = {
      similarities: parsedResponse.similarities?.map((s: Record<string, string | string[]>) => ({
        ...s,
        type: 'similar' as const,
        sources: (s.sources as string[])?.map((sourceName: string) => {
          const result = results.find(r => 
            r.standardName.toLowerCase().includes(sourceName.toLowerCase()) ||
            r.standardId.toLowerCase().includes(sourceName.toLowerCase())
          );
          return result ? {
            standardId: result.standardId,
            standardName: result.standardName,
            page: result.page,
            chapterTitle: result.chapterTitle,
            sectionTitle: result.section.title,
          } : null;
        }).filter(Boolean),
      })) || [],
      differences: parsedResponse.differences?.map((d: Record<string, string | string[]>) => ({
        ...d,
        type: 'different' as const,
        sources: (d.sources as string[])?.map((sourceName: string) => {
          const result = results.find(r => 
            r.standardName.toLowerCase().includes(sourceName.toLowerCase()) ||
            r.standardId.toLowerCase().includes(sourceName.toLowerCase())
          );
          return result ? {
            standardId: result.standardId,
            standardName: result.standardName,
            page: result.page,
            chapterTitle: result.chapterTitle,
            sectionTitle: result.section.title,
          } : null;
        }).filter(Boolean),
      })) || [],
      unique: parsedResponse.unique?.map((u: Record<string, string | string[]>) => ({
        ...u,
        type: 'unique' as const,
        sources: (u.sources as string[])?.map((sourceName: string) => {
          const result = results.find(r => 
            r.standardName.toLowerCase().includes(sourceName.toLowerCase()) ||
            r.standardId.toLowerCase().includes(sourceName.toLowerCase())
          );
          return result ? {
            standardId: result.standardId,
            standardName: result.standardName,
            page: result.page,
            chapterTitle: result.chapterTitle,
            sectionTitle: result.section.title,
          } : null;
        }).filter(Boolean),
      })) || [],
      summary: parsedResponse.summary || 'Comparison completed successfully.',
    };

    return enrichedComparison;
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}
