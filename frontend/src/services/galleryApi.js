import { api } from './api';

export async function getGalleries(params = {}, signal) {
  const response = await api.get('/galleries', { params, signal });
  return response.data;
}
