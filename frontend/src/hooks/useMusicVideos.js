import { useState, useCallback } from 'react';
import { useApi } from './useApi';
import { getMusicVideos } from '../services/musicVideoApi';

export function useMusicVideos(params = {}) {
    const [retryKey, setRetryKey] = useState(0);
    const retry = useCallback(() => setRetryKey((k) => k + 1), []);
    const serializedParams = JSON.stringify(params);

    const result = useApi(
        () => getMusicVideos(JSON.parse(serializedParams)),
        [serializedParams, retryKey]
    );

    return { ...result, retry };
}
