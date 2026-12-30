import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAlbums } from '../hooks/useAlbums';

const formatAlbumType = (type) => {
  if (!type) return 'ALBUM';
  return String(type).replace(/_/g, ' ').toUpperCase();
};

const AlbumsSection = () => {
  const { data, loading, error, retry } = useAlbums();
  const [activeIndex, setActiveIndex] = useState(0);

  const albums = Array.isArray(data) ? data.slice(0, 4) : [];
  const safeIndex = activeIndex < albums.length ? activeIndex : 0;
  const activeAlbum = albums[safeIndex];

  return (
    <section
      id="discography-preview"
      className="relative bg-accent text-offwhite py-30 pt-2 sm:px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-[3px] bg-accent2" />
              <span className="text-xs md:text-sm font-heading tracking-widest uppercase text-accent2 font-bold">
                Discography Showcase
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display-bold tracking-tight text-offwhite">
              TWICE Albums
            </h2>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="space-y-10 animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 flex justify-center lg:justify-start pr-12 sm:pr-16">
                <div className="aspect-square w-64 sm:w-72 md:w-80 rounded-xl bg-white/10" />
              </div>
              <div className="lg:col-span-6 space-y-5">
                <div className="flex gap-3">
                  <div className="h-6 w-24 rounded-full bg-white/10" />
                  <div className="h-6 w-28 rounded-full bg-white/10" />
                </div>
                <div className="h-12 w-3/4 rounded-lg bg-white/10" />
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-white/10" />
                  <div className="h-4 w-5/6 rounded bg-white/10" />
                </div>
                <div className="flex gap-4 pt-2">
                  <div className="h-11 w-40 rounded-lg bg-white/10" />
                  <div className="h-11 w-40 rounded-lg bg-white/10" />
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-3 pt-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-white/10" />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="py-16 px-6 rounded-2xl border border-white/10 bg-white/[0.03] text-center space-y-4">
            <p className="text-sm sm:text-base font-heading text-red-400">
              Gagal memuat data album dari server.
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
        {!loading && !error && albums.length === 0 && (
          <div className="py-16 text-center text-sm font-body text-offwhite/60">
            No Available Album Data in This Section
          </div>
        )}

        {/* Main Turntable Stage */}
        {!loading && !error && activeAlbum && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Kolom Kiri: Interactive Turntable Stage */}
              <div className="lg:col-span-6 flex justify-center lg:justify-start pr-12 sm:pr-16">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAlbum.slug || activeAlbum.id || safeIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="relative flex items-center"
                  >
                    {/* Vinyl Disc (z-0, menjorok 35-40% ke kanan) */}
                    <motion.div
                      initial={{ x: '-20%', opacity: 0 }}
                      animate={{ x: '50%', opacity: 1 }}
                      exit={{ x: '-20%', opacity: 0 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="absolute right-0 z-0 w-60 sm:w-68 md:w-76 aspect-square rounded-full shadow-2xl flex items-center justify-center"
                      style={{
                        background:
                          'repeating-radial-gradient(circle at center, #18141c 0px, #18141c 3px, #25202b 4px, #120E16 6px)',
                      }}
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
                        className="w-full h-full rounded-full flex items-center justify-center relative"
                      >
                        {/* Subtle Vinyl Gloss */}
                        <div
                          className="absolute inset-0 rounded-full pointer-events-none opacity-25"
                          style={{
                            background:
                              'conic-gradient(from 45deg, transparent 0deg, rgba(255,255,255,0.35) 35deg, transparent 70deg, transparent 180deg, rgba(255,255,255,0.25) 215deg, transparent 250deg)',
                          }}
                        />

                        {/* Center Label (Mini-artwork) */}
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#FF5FA2]/70 shadow-inner relative flex items-center justify-center bg-gradient-to-br from-[#FF5FA2] to-[#FF9A6C]">
                          {activeAlbum.cover_url && (
                            <img
                              src={activeAlbum.cover_url}
                              alt={`${activeAlbum.title} vinyl label`}
                              className="w-full h-full object-cover"
                            />
                          )}
                          {/* Center Spindle Hole */}
                          <div className="absolute w-4 h-4 rounded-full bg-accent border border-white/25" />
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Album Cover (z-10) */}
                    <div className="aspect-square w-64 sm:w-72 md:w-80 relative z-10 shadow-2xl overflow-hidden border border-white/10 bg-white/5">
                      <img
                        src={activeAlbum.cover_url}
                        alt={activeAlbum.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Kolom Kanan: Metadata & CTA */}
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`meta-${activeAlbum.slug || activeAlbum.id || safeIndex}`}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className=" py-1 rounded text-xs font-heading font-bold tracking-wider uppercase text-offwhite border-b-3 border-offwhite">
                        {formatAlbumType(activeAlbum.album_type)}
                      </span>
                      {activeAlbum.release_date && (
                        <span className="text-xs sm:text-sm font-mayeka tracking-wider text-offwhite border-b-3 border-accent">
                          {activeAlbum.release_date}
                        </span>
                      )}
                    </div>

                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-title tracking-tight text-offwhite leading-tight">
                      {activeAlbum.title}
                    </h3>

                    {activeAlbum.description && (
                      <p className="text-sm sm:text-base font-body text-offwhite/75 line-clamp-3 leading-relaxed">
                        {activeAlbum.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        to={`/discography/${activeAlbum.slug}`}
                        className="px-6 py-3 rounded bg-matteblack hover:bg-[#FF9A6C] text-accent font-heading text-xs sm:text-sm uppercase tracking-wider font-bold transition-colors duration-300 shadow-lg"
                      >
                        VIEW TRACKLIST
                      </Link>
                      <Link
                        to="/discography"
                        className="px-6 py-3 rounded border border-matteblack hover:border-offwhite hover:text-accent2 text-offwhite hover:bg-accent2/50 font-heading text-xs sm:text-sm uppercase tracking-wider font-bold transition-colors duration-300"
                      >
                        ALL DISCOGRAPHY
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Thumbnail Switcher */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 pb-6">
              {albums.map((album, index) => {
                const isActive = index === safeIndex;
                return (
                  <button
                    key={album.id || album.slug || index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Preview ${album.title}`}
                    className={`w-16 h-16 md:w-20 md:h-20 aspect-square overflow-hidden cursor-pointer transition-all duration-300 ${isActive
                      ? 'ring-2 ring-accent2 scale-105 opacity-100 shadow-lg'
                      : 'opacity-45 hover:opacity-90'
                      }`}
                  >
                    <img
                      src={album.cover_url}
                      alt={album.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '5rem',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(18,14,22,0.35) 35%, rgba(18,14,22,0.75) 65%, #120E16 90%, #120E16 100%)'
        }}
      />
    </section>
  );
};

export default AlbumsSection;
