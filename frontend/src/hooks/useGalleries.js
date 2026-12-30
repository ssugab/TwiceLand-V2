import { useState, useCallback, useEffect } from 'react';
import { useApi } from './useApi';
import { getGalleries } from '../services/galleryApi';

export function useGalleries(params = {}) {
  const [retryKey, setRetryKey] = useState(0);
  const [extraPhotos, setExtraPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const serializedParams = JSON.stringify(params);

  const { data: initialPayload, loading, error } = useApi(
    () => getGalleries({ ...JSON.parse(serializedParams), page: 1 }),
    [serializedParams, retryKey]
  );

  useEffect(() => {
    setExtraPhotos([]);
    setPage(1);
    if (initialPayload?.meta) {
      setHasMore(initialPayload.meta.current_page < initialPayload.meta.last_page);
    } else {
      setHasMore(false);
    }
  }, [initialPayload]);

  const retry = useCallback(() => {
    setExtraPhotos([]);
    setPage(1);
    setRetryKey((k) => k + 1);
  }, []);

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    const nextPage = page + 1;
    setLoadingMore(true);
    try {
      const payload = await getGalleries({
        ...JSON.parse(serializedParams),
        page: nextPage,
      });
      const newItems = Array.isArray(payload?.data) ? payload.data : [];
      setExtraPhotos((prev) => [...prev, ...newItems]);
      setPage(nextPage);
      if (payload?.meta) {
        setHasMore(payload.meta.current_page < payload.meta.last_page);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error('[Gallery LoadMore]', err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, page, serializedParams]);

  const initialPhotos = Array.isArray(initialPayload?.data)
    ? initialPayload.data
    : Array.isArray(initialPayload)
      ? initialPayload
      : [];

  return {
    data: [...initialPhotos, ...extraPhotos],
    loading,
    loadingMore,
    hasMore,
    loadMore,
    error,
    retry,
  };
}
