import { api } from './api';

export const memberService = {
    async getAllMembers(signal) {
        const response = await api.get('/members', { signal });
        // Laravel Resource membungkus array di dalam key "data"
        return response.data?.data ?? [];
    },

    async getMemberBySlug(slug, signal) {
        const response = await api.get(`/members/${slug}`, { signal });
        return response.data?.data;
    },
};