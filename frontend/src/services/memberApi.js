const API_URL = import.meta.env.VITE_API_URL || 'http://twiceland-api.test/api';

export const memberService = {
    async getAllMembers(signal) {
        const response = await fetch(`${API_URL}/members`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            signal,
        });

        if (!response.ok) {
            throw new Error(`Gagal memuat data member (Status: ${response.status})`);
        }

        const result = await response.json();
        // Laravel Resource membungkus array di dalam key "data"
        return result.data ?? [];
    },

    async getMemberBySlug(slug, signal) {
        const response = await fetch(`${API_URL}/members/${slug}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            signal,
        });

        if (!response.ok) {
            throw new Error(`Member tidak ditemukan (Status: ${response.status})`);
        }

        const result = await response.json();
        return result.data;
    },
};