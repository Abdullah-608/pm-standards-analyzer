'use client';

import { useQuery, useQueries } from '@tanstack/react-query';
import type { StructuredStandard } from '@/types/standards';

const STANDARDS_IDS = ['pmbok', 'prince2', 'iso'] as const;

async function fetchStandard(id: string): Promise<StructuredStandard> {
  const response = await fetch(`/data/content/${id}.json`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch ${id}: ${response.status}`);
  }
  
  const data = await response.json();
  return data;
}

export function useStandard(id: string) {
  return useQuery({
    queryKey: ['standard', id],
    queryFn: () => fetchStandard(id),
    enabled: !!id, // Only fetch if id is provided
    staleTime: Infinity, // Standards data never changes
    gcTime: Infinity,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
  });
}

export function useAllStandards() {
  const queries = useQueries({
    queries: STANDARDS_IDS.map(id => ({
      queryKey: ['standard', id],
      queryFn: () => fetchStandard(id),
      staleTime: Infinity,
      gcTime: Infinity,
      retry: 3,
      retryDelay: (attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 10000),
    })),
  });
  
  return {
    data: queries.map(q => q.data).filter(Boolean) as StructuredStandard[],
    isLoading: queries.some(q => q.isLoading),
    isError: queries.some(q => q.isError),
    errors: queries.map(q => q.error).filter(Boolean),
  };
}

export function useMultipleStandards(ids: string[]) {
  const queries = useQueries({
    queries: ids.map(id => ({
      queryKey: ['standard', id],
      queryFn: () => fetchStandard(id),
      staleTime: Infinity,
      gcTime: Infinity,
      retry: 3,
      retryDelay: (attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 10000),
    })),
  });
  
  return {
    data: queries.map(q => q.data).filter(Boolean) as StructuredStandard[],
    isLoading: queries.some(q => q.isLoading),
    isError: queries.some(q => q.isError),
    errors: queries.map(q => q.error).filter(Boolean),
  };
}

