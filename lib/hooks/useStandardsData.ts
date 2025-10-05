'use client';

import { useQuery, useQueries } from '@tanstack/react-query';
import { useMemo } from 'react';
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
  
  // Create stable references for memoization
  const queryData = queries.map(q => q.data);
  const queryLoading = queries.map(q => q.isLoading);
  const queryError = queries.map(q => q.isError);
  const queryErrors = queries.map(q => q.error);
  
  // Memoize the data array with proper dependency tracking
  const data = useMemo(() => {
    return queryData.filter(Boolean) as StructuredStandard[];
  }, [queryData]);
  
  // Memoize the loading state
  const isLoading = useMemo(() => {
    return queryLoading.some(loading => loading);
  }, [queryLoading]);
  
  // Memoize the error state
  const isError = useMemo(() => {
    return queryError.some(error => error);
  }, [queryError]);
  
  // Memoize the errors array
  const errors = useMemo(() => {
    return queryErrors.filter(Boolean);
  }, [queryErrors]);
  
  return {
    data,
    isLoading,
    isError,
    errors,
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
  
  // Extract data for dependency tracking
  const queryData = queries.map(q => q.data);
  const queryLoading = queries.map(q => q.isLoading);
  const queryError = queries.map(q => q.isError);
  const queryErrors = queries.map(q => q.error);
  
  // Memoize the data array to prevent unnecessary re-renders
  const data = useMemo(() => {
    return queryData.filter(Boolean) as StructuredStandard[];
  }, [queryData]);
  
  // Memoize the loading state
  const isLoading = useMemo(() => {
    return queryLoading.some(loading => loading);
  }, [queryLoading]);
  
  // Memoize the error state
  const isError = useMemo(() => {
    return queryError.some(error => error);
  }, [queryError]);
  
  // Memoize the errors array
  const errors = useMemo(() => {
    return queryErrors.filter(Boolean);
  }, [queryErrors]);
  
  return {
    data,
    isLoading,
    isError,
    errors,
  };
}

