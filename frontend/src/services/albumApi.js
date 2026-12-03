import { api } from './api';

export async function getAlbums(signal) {
    const response = await api.get('/albums', { signal });
    // Laravel Resource membungkus array di dalam key "data"
    return response.data?.data ?? [];
}

export async function getAlbumBySlug(slug, signal) {
    const response = await api.get(`/albums/${slug}`, { signal });
    return response.data?.data ?? null;
}
