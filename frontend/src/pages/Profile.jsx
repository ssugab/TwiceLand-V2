import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MemberCard from '../components/Members/MembersCard';
import ProfileDetail from '../components/Members/ProfileDetail';
import TwiceLoader from '../components/icons/TwiceLoader';
import { memberService } from '../services/memberApi';
import { useApi } from '../hooks/useApi';

const FILTERS = ['ALL', 'MISAMO', 'VOCAL', 'DANCE', 'RAP'];

const Profile = () => {
    const { slug } = useParams(); // Membaca :slug dari URL /profile/:slug
    const navigate = useNavigate();
    const { data: members, loading, error } = useApi(memberService.getAllMembers);
    const [activeFilter, setActiveFilter] = useState('ALL');

    const filteredMembers = useMemo(() => {
        if (!Array.isArray(members)) return [];
        const sorted = [...members].sort((a, b) => (a.sort_order ?? 99) - (b.sort_order ?? 99));

        if (activeFilter === 'ALL') return sorted;
        if (activeFilter === 'MISAMO') {
            return sorted.filter((m) => m.sub_unit?.toUpperCase() === 'MISAMO');
        }

        return sorted.filter((m) => {
            const posList = Array.isArray(m.positions)
                ? m.positions
                : Array.isArray(m.position)
                    ? m.position
                    : [m.position || ''];
            return posList.some((p) => p.toUpperCase().includes(activeFilter));
        });
    }, [members, activeFilter]);

    // Mencari data member yang cocok dengan :slug di URL untuk ditampilkan di pop-up
    const selectedMember = useMemo(() => {
        if (!slug || !Array.isArray(members)) return null;
        return members.find((m) => m.slug === slug) || null;
    }, [slug, members]);

    const handleCloseModal = () => {
        // Tetap di halaman /profile saat modal ditutup
        navigate('/profile');
    };

    return (
        <>
            <section className="min-h-screen bg-matteblack pt-32 pb-28 px-4 sm:px-6 md:px-12">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-accent2">
                        <div>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading text-offwhite leading-none bg-clip-text text-transparent inline-block animate-gradient-vibrant drop-shadow-[0_4px_16px_rgba(255,95,162,0.3)]"
                                style={{
                                    backgroundImage: "var(--gradient-twice)",
                                    backgroundSize: "200% 200%"
                                }}>
                                TWICE Profiles
                            </h1>
                            <p className="mt-3 text-sm sm:text-base text-offwhite/75 font-body max-w-xl">
                                Explore individual biographies, official colors, positions, and galleries of all nine members.
                            </p>
                        </div>

                        {/* Filter Pills */}
                        <div className="flex flex-wrap gap-2">
                            {FILTERS.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-4 py-2 rounded-md text-xs font-heading tracking-wider uppercase font-bold transition-all duration-300 cursor-pointer ${activeFilter === filter
                                        ? 'bg-accent text-offwhite shadow-[0_0_20px_rgba(255,95,162,0.5)] border border-accent'
                                        : 'bg-white/[0.06] text-offwhite/75 border border-white/15 hover:border-accent2 hover:text-offwhite'
                                        }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* States */}
                    {loading && (
                        <div className="py-20">
                            <TwiceLoader text="Loading Profiles..." />
                        </div>
                    )}

                    {error && (
                        <p className="text-center text-sm font-heading text-red-400 py-20">
                            Failed to Load Members from Server.
                        </p>
                    )}

                    {/* Grid 9 Members */}
                    {!loading && !error && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredMembers.map((member) => (
                                <MemberCard
                                    key={member.id || member.slug || member.name}
                                    member={member}
                                    variant="grid"
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Pop-Up Modal otomatis muncul jika URL berisi /profile/:slug */}
            <ProfileDetail member={selectedMember} onClose={handleCloseModal} />
        </>
    );
};

export default Profile;