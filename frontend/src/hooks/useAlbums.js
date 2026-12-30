import { useApi } from './useApi';
import { getAlbums, getAlbumBySlug } from '../services/albumApi';

export function useAlbums() {
    return useApi(getAlbums, []);
}

export function useAlbumDetail(slug) {
    return useApi((signal) => getAlbumBySlug(slug, signal), [slug]);
}