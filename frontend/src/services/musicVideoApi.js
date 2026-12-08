import { api } from './api';

export async function getMusicVideos(params = {}, signal) {
  const response = await api.get('/music-videos', { params, signal });
  // Laravel Resource membungkus array di dalam key "data"
  return response.data?.data ?? [];
}
