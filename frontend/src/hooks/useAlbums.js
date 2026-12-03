import { useState, useCallback } from 'react';
import { useApi } from './useApi';
import { getAlbums, getAlbumBySlug } from '../services/albumApi';

export function useAlbums() {
    const [retryKey, setRetryKey] = useState(0);
    const retry = useCallback(() => setRetryKey((k) => k + 1), []);
    const result = useApi(getAlbums, [retryKey]);

    return { ...result, retry };
}

export function useAlbumDetail(slug) {
    const [retryKey, setRetryKey] = useState(0);
    const retry = useCallback(() => setRetryKey((k) => k + 1), []);
    const result = useApi(() => getAlbumBySlug(slug), [slug, retryKey]);

    return { ...result, retry };
}