import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAlbums } from '../hooks/useAlbums';
import AlbumCard from '../components/albums/AlbumCard';
import { DiscographyGridSkeleton } from '../components/albums/AlbumSkeleton';

const FILTER_TABS = [
  'ALL',
  'FULL ALBUM',
  'MINI ALBUM',
  'SINGLE',
  'JAPANESE',
  'SPECIAL',
];

const normalizeAlbumType = (type) => {
  if (!type) return '';
  const cleaned = String(type).replace(/_/g, ' ').toUpperCase().trim();
  if (cleaned === 'JAPAN' || cleaned.includes('JAPAN')) return 'JAPANESE';
  return cleaned;
};

const Discography = () => {
  const { data: albums, loading, error, retry } = useAlbums();
  const [activeTab, setActiveTab] = useState('ALL');

  const filteredAlbums = useMemo(() => {
    if (!Array.isArray(albums)) return [];

    const sorted = [...albums].sort((a, b) => {
      const dateA = a.release_date ? new Date(a.release_date).getTime() : 0;
      const dateB = b.release_date ? new Date(b.release_date).getTime() : 0;
      return dateB - dateA;
    });

    if (activeTab === 'ALL') return sorted;

    return sorted.filter(
      (album) => normalizeAlbumType(album.album_type) === activeTab
    );
  }, [albums, activeTab]);

  return (
    <section className="min-h-screen bg-matteblack text-offwhite pt-32 pb-28 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 pb-6 pt-6 rounded-t-lg rounded-b-lg border-t-5 border-b-5 border-accent flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-title tracking-tight text-offwhite">
              Discography
            </h1>
            <p className="mt-3 text-sm sm:text-base text-offwhite/75 font-body max-w-2xl">
              Explore TWICE&apos;s Korean and Japanese studio albums, mini albums, singles, and special releases.
            </p>
          </div>

          {!loading && !error && (
            <div className="text-xs sm:text-sm font-display-bold tracking-wider uppercase text-offwhite/70 bg-white/[0.05] border border-white/10 px-4 py-2 rounded self-start md:self-auto">
              Showing <span className="text-[#FF5FA2] font-bold">{filteredAlbums.length}</span> Releases
            </div>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 rounded text-xs font-heading tracking-wider uppercase font-bold transition-colors cursor-pointer ${isActive ? 'text-matteblack' : 'text-offwhite/70 hover:border-accent2 hover:text-offwhite bg-white/[0.04] border border-white/10'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="discographyFilterTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#FF5FA2] z-0"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Loading State */}
        {loading && <DiscographyGridSkeleton />}

        {/* Error State */}
        {!loading && error && (
          <div className="py-20 px-6 rounded-2xl border border-white/10 bg-white/[0.03] text-center space-y-4">
            <p className="text-sm sm:text-base font-heading text-red-400">
              Gagal memuat katalog diskografi dari server.
            </p>
            <button
              type="button"
              onClick={retry}
              className="px-5 py-2.5 rounded-lg bg-[#FF5FA2] text-matteblack font-heading text-xs uppercase tracking-wider font-bold hover:bg-[#FF9A6C] transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredAlbums.length === 0 && (
          <div className="py-20 text-center rounded-2xl border border-white/10 bg-white/[0.02]">
            <p className="text-sm sm:text-base font-body text-offwhite/65">
              Belum ada rilisan untuk kategori <span className="text-[#FF9A6C] font-bold">{activeTab}</span>.
            </p>
          </div>
        )}

        {/* Albums Grid */}
        {!loading && !error && filteredAlbums.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredAlbums.map((album) => (
              <AlbumCard key={album.id || album.slug} album={album} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Discography;
