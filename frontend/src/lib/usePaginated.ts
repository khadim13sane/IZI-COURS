'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api, ApiError } from '@/lib/api';

interface Page<T> {
  items: T[];
  nextCursor: string | null;
}

/** Liste paginée par curseur : charge la 1re page, puis « Charger plus ». */
export function usePaginated<T>(path: string, params: Record<string, string> = {}) {
  const [items, setItems] = useState<T[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const key = JSON.stringify(params);
  const reqId = useRef(0);

  const load = useCallback(
    async (cursor: string | null) => {
      const id = ++reqId.current;
      setLoading(true);
      setError(null);
      const qs = new URLSearchParams({
        ...(JSON.parse(key) as Record<string, string>),
        limit: '20',
      });
      if (cursor) qs.set('cursor', cursor);
      try {
        const res = await api<Page<T>>(`${path}?${qs.toString()}`);
        if (id !== reqId.current) return;
        setItems((prev) => (cursor ? [...prev, ...res.items] : res.items));
        setNextCursor(res.nextCursor);
      } catch (err) {
        if (id !== reqId.current) return;
        setError(err instanceof ApiError ? err.message : 'Erreur réseau.');
      } finally {
        if (id === reqId.current) setLoading(false);
      }
    },
    [path, key],
  );

  useEffect(() => {
    void load(null);
  }, [load]);

  return {
    items,
    loading,
    error,
    hasMore: nextCursor !== null,
    loadMore: () => (nextCursor ? load(nextCursor) : Promise.resolve()),
    reload: () => load(null),
  };
}
