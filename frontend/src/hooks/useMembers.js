import { useState, useEffect } from 'react';
import { memberService } from '../services/memberApi';

export function useMembers() {
    const [members, setMembers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchMembers() {
            try {
                setIsLoading(true);
                setError(null);
                const data = await memberService.getAllMembers(controller.signal);

                // Pastikan terurut berdasarkan sort_order dari ERD (1 s/d 9)
                const sorted = [...data].sort((a, b) => (a.sort_order ?? 99) - (b.sort_order ?? 99));
                setMembers(sorted);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message || 'Terjadi kesalahan saat menghubungkan ke server.');
                }
            } finally {
                setIsLoading(false);
            }
        }

        fetchMembers();

        // Cleanup function: batalkan request jika komponen unmount
        return () => controller.abort();
    }, []);

    return { members, isLoading, error };
}