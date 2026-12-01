import React from 'react';
import { Link } from 'react-router-dom';

const MemberCard = ({ member, variant = 'carousel' }) => {
    const formattedPositions = Array.isArray(member.positions)
        ? member.positions.join(' • ')
        : Array.isArray(member.position)
            ? member.position.join(' • ')
            : member.position;

    const isGrid = variant === 'grid';

    return (
        <Link
            to={`/profile/${member.slug}`}
            style={{ '--member-color': member.color_hex || '#FF5FA2' }}
            className={`${isGrid ? 'w-full aspect-[3/4]' : 'snap-start shrink-0 w-[290px] sm:w-[270px]'
                } rounded-3xl bg-white/[0.06] hover:bg-white/[0.10] border border-[var(--member-color)]/50 hover:border-[var(--member-color)] hover:shadow-[0_0_25px_color-mix(in_srgb,var(--member-color)_45%,transparent)] backdrop-blur-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between cursor-pointer border-r-6`}
        >
            {/* Member Visual Box: Mengisi 100% tinggi kartu jika variant="grid" */}
            <div className={`relative w-full overflow-hidden bg-white/5 ${isGrid ? 'h-full' : 'h-80'}`}>
                <img
                    src={member.image_url}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top filter brightness-[0.92] group-hover:scale-105 group-hover:brightness-100 transition-all duration-500 ease-out"
                />

                {/* Gradient Scrim halus di bagian bawah */}
                <div className="absolute inset-0 bg-gradient-to-t from-matteblack/70 via-transparent to-transparent pointer-events-none" />

                {/* Hangul Accent Overlay (tetap dipertahankan sebagai estetika visual halus) */}
                <div
                    className="absolute bottom-3 right-4 text-4xl font-title text-white/15 select-none pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity
                    "
                    style={{ color: member.color_hex }}
                >
                    {member.korean_name}
                </div>
            </div>

            {/* Card Details: HANYA dirender pada HomePage (variant === 'carousel') */}
            {!isGrid && (
                <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <div className="flex items-baseline justify-between mb-1">
                            <h3 className="text-2xl font-display-bold text-offwhite group-hover:text-accent transition-colors">
                                {member.name}
                            </h3>

                        </div>

                        <p className="text-xs font-heading text-accent2/90 mb-3 tracking-wide font-bold">
                            {formattedPositions}
                        </p>

                        <p className="text-xs sm:text-sm text-offwhite/75 font-body leading-relaxed line-clamp-3">
                            {member.bio}
                        </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-heading">
                        <span className="text-offwhite/50 uppercase tracking-wider font-semibold">
                            Twice Profile
                        </span>
                        <span className="text-accent group-hover:translate-x-1 transition-transform duration-200 font-bold">
                            Explore →
                        </span>
                    </div>
                </div>
            )}
        </Link>
    );
};

export default MemberCard;