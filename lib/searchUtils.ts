/**
 * Search utilities for intelligent content discovery across standards
 */

import type { StructuredStandard, ContentChapter, ContentSection } from '@/types/standards';

export interface SearchResult {
  section: ContentSection;
  chapterId: string;
  chapterTitle: string;
  standardId: string;
  standardName: string;
  score: number;
  matchType: 'keyword' | 'title' | 'content';
  page: number;
}

/**
 * Extract all unique keywords from a standard for autocomplete
 */
export function extractKeywords(standard: StructuredStandard): string[] {
  const keywords = new Set<string>();

  standard.chapters?.forEach((chapter: ContentChapter) => {
    // Add chapter keywords
    chapter.keywords?.forEach(kw => {
      if (kw && kw.trim()) {
        keywords.add(kw.toLowerCase().trim());
      }
    });

    // Add section keywords
    chapter.sections?.forEach((section: ContentSection) => {
      section.keywords?.forEach(kw => {
        if (kw && kw.trim()) {
          keywords.add(kw.toLowerCase().trim());
        }
      });
    });
  });

  return Array.from(keywords).sort();
}

/**
 * Get popular search topics across all standards
 */
export function getPopularTopics(standards: StructuredStandard[]): string[] {
  const keywordFrequency = new Map<string, number>();

  standards.forEach(standard => {
    const keywords = extractKeywords(standard);
    keywords.forEach(kw => {
      keywordFrequency.set(kw, (keywordFrequency.get(kw) || 0) + 1);
    });
  });

  // Return keywords that appear in multiple standards (more relevant)
  return Array.from(keywordFrequency.entries())
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([keyword]) => keyword)
    .slice(0, 50); // Top 50 popular topics
}

/**
 * Smart search algorithm: find most relevant sections for a query
 */
export function searchSections(
  query: string,
  standard: StructuredStandard,
  maxResults: number = 3
): SearchResult[] {
  const results: SearchResult[] = [];
  const queryLower = query.toLowerCase().trim();
  const queryWords = queryLower.split(/\s+/);

  standard.chapters?.forEach((chapter: ContentChapter) => {
    chapter.sections?.forEach((section: ContentSection) => {
      let score = 0;
      let matchType: 'keyword' | 'title' | 'content' = 'content';

      // 1. Keyword matching (highest priority - 10 points per match)
      const keywordMatches = section.keywords?.filter(kw =>
        queryWords.some(word => kw.toLowerCase().includes(word))
      ).length || 0;
      
      if (keywordMatches > 0) {
        score += keywordMatches * 10;
        matchType = 'keyword';
      }

      // 2. Title matching (medium priority - 5 points)
      const titleLower = section.title.toLowerCase();
      const titleMatches = queryWords.filter(word => titleLower.includes(word)).length;
      if (titleMatches > 0) {
        score += titleMatches * 5;
        if (matchType !== 'keyword') matchType = 'title';
      }

      // 3. Content matching (low priority - 2 points per paragraph)
      const contentMatches = section.content?.filter(p =>
        queryWords.some(word => p.text.toLowerCase().includes(word))
      ).length || 0;
      
      if (contentMatches > 0) {
        score += contentMatches * 2;
      }

      // 4. Exact phrase matching (bonus 15 points)
      if (titleLower.includes(queryLower)) {
        score += 15;
      }

      if (score > 0) {
        results.push({
          section,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          standardId: standard.id,
          standardName: standard.shortName || standard.title,
          score,
          matchType,
          page: section.page || chapter.page,
        });
      }
    });

    // Also check chapters without sections (direct content)
    if (chapter.content && chapter.content.length > 0) {
      let score = 0;
      let matchType: 'keyword' | 'title' | 'content' = 'content';

      const keywordMatches = chapter.keywords?.filter(kw =>
        queryWords.some(word => kw.toLowerCase().includes(word))
      ).length || 0;
      
      if (keywordMatches > 0) {
        score += keywordMatches * 10;
        matchType = 'keyword';
      }

      const titleLower = chapter.title.toLowerCase();
      const titleMatches = queryWords.filter(word => titleLower.includes(word)).length;
      if (titleMatches > 0) {
        score += titleMatches * 5;
        if (matchType !== 'keyword') matchType = 'title';
      }

      const contentMatches = chapter.content?.filter(p =>
        queryWords.some(word => p.text.toLowerCase().includes(word))
      ).length || 0;
      
      if (contentMatches > 0) {
        score += contentMatches * 2;
      }

      if (score > 0) {
        // Create a pseudo-section from chapter
        results.push({
          section: {
            id: chapter.id,
            title: chapter.title,
            page: chapter.page,
            keywords: chapter.keywords || [],
            content: chapter.content || [],
          },
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          standardId: standard.id,
          standardName: standard.shortName || standard.title,
          score,
          matchType,
          page: chapter.page,
        });
      }
    }
  });

  // Sort by score (highest first) and return top N
  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults);
}

/**
 * Filter autocomplete suggestions based on input
 */
export function filterSuggestions(
  input: string,
  allKeywords: string[],
  maxSuggestions: number = 10
): string[] {
  if (!input || input.length < 2) return [];

  const inputLower = input.toLowerCase().trim();
  
  // Exact prefix matches first, then contains matches
  const prefixMatches = allKeywords.filter(kw => kw.startsWith(inputLower));
  const containsMatches = allKeywords.filter(kw => 
    kw.includes(inputLower) && !kw.startsWith(inputLower)
  );

  return [...prefixMatches, ...containsMatches].slice(0, maxSuggestions);
}
