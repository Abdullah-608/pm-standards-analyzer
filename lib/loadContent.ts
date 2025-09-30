// Dynamic content loader for JSON-based standards

import type { StructuredStandard } from './structuredContent';

// Load content from JSON files
export async function loadStandardContent(standardId: string): Promise<StructuredStandard | null> {
  try {
    // In production, this would fetch from your API or load from static JSON
    const response = await fetch(`/data/content/${standardId}.json`);
    if (!response.ok) {
      console.warn(`Content not found for ${standardId}, using default`);
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error(`Error loading content for ${standardId}:`, error);
    return null;
  }
}

// Check if JSON content exists
export function hasJSONContent(): boolean {
  // This would check if the JSON file exists
  // For now, return false to use hardcoded content
  return false;
}

// Merge hardcoded content with loaded JSON (fallback strategy)
export async function getStandardContent(
  standardId: string,
  fallbackContent: StructuredStandard
): Promise<StructuredStandard> {
  const loadedContent = await loadStandardContent(standardId);
  return loadedContent || fallbackContent;
}
