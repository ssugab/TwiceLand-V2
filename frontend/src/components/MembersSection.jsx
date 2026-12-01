import React, { useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { memberService } from '../services/memberApi';
import { useApi } from '../hooks/useApi';
import TwiceLoader from './icons/TwiceLoader';
import MemberCard from './MembersCard';
import ArrowBigRightIcon from './icons/ArrowRightIcon';
import ArrowBigLeftIcon from './icons/ArrowLeftIcon';

const MembersSection = () => {
  const scrollContainerRef = useRef(null);
  const { data: members, loading, error } = useApi(memberService.getAllMembers);

  // Mengurutkan member berdasarkan sort_order dari database tanpa mengubah array asli
  const sortedMembers = useMemo(() => {
    if (!Array.isArray(members)) return [];
    return [...members].sort((a, b) => (a.sort_order ?? 99) - (b.sort_order ?? 99));
  }, [members]);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <section id="members" className="relative overflow-hidden bg-matteblack pt-32 pb-48 px-4">
        <TwiceLoader text="Loading 9 Members..." />
      </section>
    );
  }

  if (error) {
    return (
      <section id="members" className="relative overflow-hidden bg-matteblack pt-32 pb-48 px-4 text-center">
        <p className="text-sm font-heading text-red-400">Failed to Load Members from Server.</p>
      </section>
    );
  }

  if (!sortedMembers.length) {
    return (
      <section id="members" className="relative overflow-hidden bg-matteblack pt-32 pb-48 px-4 text-center">
        <p className="text-sm font-heading text-offwhite/50">No Members Data Found.</p>
      </section>
    );
  }

  return (
    <section id="members" className="relative overflow-hidden bg-matteblack pt-32 pb-48 px-4 sm:px-6 md:px-12">
      {/* TOP TRANSITION BRIDGE: Menyambungkan warna Solid Apricot (#FF9A6C) dari Latest Updates */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none z-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 pb-4 border-b border-white/20">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-[2px] bg-accent2" />
              <span className="text-xs md:text-sm font-heading tracking-widest uppercase text-accent2 font-bold">
                The Nine Members
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-offwhite">
              Meet TWICE
            </h2>
            <p className="mt-2 text-sm sm:text-base text-offwhite/75 font-body max-w-lg">
              Nine unique personalities, voices, and talents united as one global phenomenon.
            </p>
          </div>

          {/* Navigation Arrows & Link to Full Profile Page */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <Link
              to="/profile"
              className="px-5 h-12 rounded bg-white/[0.08] hover:bg-accent hover:text-offwhite border border-accent hover:border-accent text-accent text-xs font-heading uppercase tracking-wider font-bold flex items-center justify-center transition-all duration-300 backdrop-blur-md"
            >
              View Details
            </Link>
            <button
              onClick={() => handleScroll('left')}
              aria-label="Scroll members left"
              className="w-12 h-12 rounded-full bg-white/[0.08] hover:bg-accent border border-accent hover:border-accent text-offwhite flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(255,95,162,0.6)] cursor-pointer backdrop-blur-md"
            >
              <ArrowBigLeftIcon className="w-5 h-5 text-accent" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              aria-label="Scroll members right"
              className="w-12 h-12 rounded-full bg-white/[0.08] hover:bg-accent border border-accent hover:border-accent text-offwhite flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(255,95,162,0.6)] cursor-pointer backdrop-blur-md"
            >
              <ArrowBigRightIcon className="w-5 h-5 text-accent" />
            </button>
          </div>
        </div>

        {/* Sliding Gallery Scroll Track (Touch Swipe + Smooth Scroll) */}
        <div
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto pb-8 pt-2 scroll-smooth no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {sortedMembers.map((member) => (
            <MemberCard
              key={member.id || member.slug || member.name}
              member={member}
              variant="carousel"
            />
          ))}
        </div>

        {/* Swipe Hint for Mobile Viewports */}
        <p className="text-center text-xs font-body text-offwhite/50 mt-4 block sm:hidden">
          ← Swipe to meet all members →
        </p>
      </div>

      {/* BOTTOM TRANSITION BRIDGE: Memudar halus dari Dark Glass ke SOLID MAGENTA (#FF337A) */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-20"
        style={{
          height: '12rem',
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(18,14,22,0.4) 30%, rgba(18,14,22,0.8) 65%, #120E16 90%, #120E16 100%)',
        }}
      />
    </section>
  );
};

export default MembersSection;