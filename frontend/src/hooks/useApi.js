import { useEffect, useState, useCallback, useRef } from 'react';

export function useApi(fetcher, deps = []) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [retryKey, setRetryKey] = useState(0);

    const retry = useCallback(() => setRetryKey((k) => k + 1), []);
    const fetcherRef = useRef(fetcher);
    fetcherRef.current = fetcher;

    useEffect(() => {
        const controller = new AbortController();

        setLoading(true);
        setError(null);

        fetcherRef.current(controller.signal)
            .then((d) => {
                if (!controller.signal.aborted) setData(d);
            })
            .catch((e) => {
                if (!controller.signal.aborted && e.name !== 'CanceledError') {
                    setError(e);
                }
            })
            .finally(() => { 
                if (!controller.signal.aborted) setLoading(false); 
            })

        return () => controller.abort();
    }, [...deps, retryKey]);

    return { data, loading, error, retry };
}