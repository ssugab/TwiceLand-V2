import React, { useEffect } from 'react';

const ProfileDetail = ({ member, onClose }) => {
    // Tutup modal dengan tombol Escape & kunci scroll background
    useEffect(() => {
        if (!member) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [member, onClose]);

    if (!member) return null;

    const positions = Array.isArray(member.positions)
        ? member.positions
        : Array.isArray(member.position)
            ? member.position
            : member.position
                ? [member.position]
                : [];

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 animate-fadeIn"
        >
            {/* Modal Container: stopPropagation mencegah klik di dalam kartu ikut menutup modal */}
            <div
                onClick={(e) => e.stopPropagation()}
                style={{ '--member-color': member.color_hex || '#FF5FA2' }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-matteblack border border-[var(--member-color)]/60 shadow-[0_0_40px_color-mix(in_srgb,var(--member-color)_30%,transparent)] grid grid-cols-1 md:grid-cols-12"
            >
                {/* Tombol Close (X) */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close member detail"
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-matteblack/80 hover:bg-accent border border-white/20 text-offwhite flex items-center justify-center transition-colors cursor-pointer"
                >
                    ✕
                </button>

                {/* Kolom Kiri: Foto Full Portrait */}
                <div className="relative md:col-span-5 h-96 md:h-auto bg-white/5">
                    <img
                        src={member.image_url}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-matteblack via-transparent to-transparent md:hidden" />
                </div>

                {/* Kolom Kanan: Detail Biodata Lengkap */}
                <div className="md:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: member.color_hex || '#FF5FA2' }}
                            />
                            <span className="text-xs font-heading tracking-widest uppercase text-accent2 font-bold">
                                {member.sub_unit ? `TWICE • ${member.sub_unit}` : 'TWICE Member'}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-baseline gap-3">
                            <h2 className="text-3xl sm:text-4xl font-display-bold text-offwhite">
                                {member.name}
                            </h2>
                            <span className="text-xl font-heading text-accent2 font-bold">
                                {member.korean_name}
                            </span>
                        </div>

                        {/* Position Badges */}
                        <div className="mt-4 flex flex-wrap gap-2">
                            {positions.map((pos, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 rounded-full text-xs font-heading font-bold bg-white/[0.08] border border-white/15 text-offwhite"
                                >
                                    {pos}
                                </span>
                            ))}
                        </div>

                        {/* Metadata Grid (Birth Date & Nationality) */}
                        <div className="mt-6 grid grid-cols-2 gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm">
                            <div>
                                <p className="text-offwhite/50 font-heading uppercase tracking-wider text-[11px]">
                                    Birth Date
                                </p>
                                <p className="mt-1 font-body text-offwhite font-semibold">
                                    {member.birth_date || '-'}
                                </p>
                            </div>
                            <div>
                                <p className="text-offwhite/50 font-heading uppercase tracking-wider text-[11px]">
                                    Nationality
                                </p>
                                <p className="mt-1 font-body text-offwhite font-semibold">
                                    {member.nationality || '-'}
                                </p>
                            </div>
                        </div>

                        {/* Biography */}
                        <div className="mt-6">
                            <p className="text-offwhite/50 font-heading uppercase tracking-wider text-[11px] mb-2">
                                Biography
                            </p>
                            <p className="text-sm text-offwhite/80 font-body leading-relaxed whitespace-pre-line">
                                {member.bio}
                            </p>
                        </div>
                    </div>

                    {/* Footer Modal */}
                    <div className="mt-8 pt-4 border-t border-white/15 flex justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-accent border border-white/20 text-xs font-heading uppercase tracking-wider text-offwhite font-bold transition-colors cursor-pointer"
                        >
                            Back to Profiles
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileDetail;