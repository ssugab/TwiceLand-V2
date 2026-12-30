import { useCallback, useEffect, useState } from 'react';
import { updateService } from '../services/updateApi';

export function useUpdates(filters = {}) {
  const [data, setData] = useState([]);
  const [options, setOptions] = useState({ years: [], categories: [] });
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [retryKey, setRetryKey] = useState(0);
  const { search = '', year = '', category = '' } = filters;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    updateService.getUpdates({ search, year, category, page: 1 }, controller.signal)
      .then((payload) => {
        setData(Array.isArray(payload?.data) ? payload.data : []);
        setOptions(payload?.filters ?? { years: [], categories: [] });
        setPage(1);
        setLastPage(payload?.meta?.last_page ?? 1);
      })
      .catch((err) => { if (!controller.signal.aborted) setError(err); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [search, year, category, retryKey]);

  const loadMore = useCallback(async () => {
    if (loadingMore || loading || page >= lastPage) return;
    setLoadingMore(true);
    setError(null);
    try {
      const next = page + 1;
      const payload = await updateService.getUpdates({ search, year, category, page: next });
      setData((current) => [...current, ...(Array.isArray(payload?.data) ? payload.data : [])]);
      setPage(next);
    } catch (err) {
      setError(err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, loading, page, lastPage, search, year, category]);

  return { data, options, loading, loadingMore, hasMore: page < lastPage, error, retry: () => setRetryKey((key) => key + 1), loadMore };
}
