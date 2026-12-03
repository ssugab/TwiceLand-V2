import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAlbumDetail } from '../hooks/useAlbums';
import TrackRow from '../components/albums/TrackRow';
import { AlbumDetailSkeleton } from '../components/albums/AlbumSkeleton';

const formatAlbumType = (type) => {
  if (!type) return 'ALBUM';
  return String(type).replace(/_/g, ' ').toUpperCase();
};

const AlbumDetail = () => {
  const { slug } = useParams();
  const { data: album, loading, error, retry } = useAlbumDetail(slug);
  const [activeVideo, setActiveVideo] = useState(null);

  const sortedTracks = useMemo(() => {
    if (!album || !Array.isArray(album.tracks)) return [];
    return [...album.tracks].sort(
      (a, b) => (a.track_number ?? 999) - (b.track_number ?? 999)
    );
  }, [album]);

  const musicVideos = useMemo(() => {
    if (!album || !Array.isArray(album.music_videos)) return [];
    return album.music_videos;
  }, [album]);

  return (
    <section className="relative min-h-screen bg-matteblack text-offwhite pt-32 pb-28 px-4 sm:px-6 md:px-12 overflow-hidden">
      {/* Ambient Blurred Backdrop */}
      {album?.cover_url && (
        <div className="absolute top-0 left-0 right-0 h-[420px] pointer-events-none overflow-hidden z-0">
          <img
            src={album.cover_url}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover blur-3xl opacity-20 scale-110"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(18,14,22,0.35) 0%, #120E16 100%)',
            }}
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            to="/discography"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-heading font-bold tracking-wider uppercase text-offwhite/75 hover:text-[#FF5FA2] transition-colors"
          >
            ← BACK TO DISCOGRAPHY
          </Link>
        </div>

        {/* Loading State */}
        {loading && <AlbumDetailSkeleton />}

        {/* Error State */}
        {!loading && error && (
          <div className="py-20 px-6 rounded-2xl border border-white/10 bg-white/[0.03] text-center space-y-4">
            <p className="text-sm sm:text-base font-heading text-red-400">
              Gagal memuat detail album.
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

        {/* Not Found State */}
        {!loading && !error && !album && (
          <div className="py-20 text-center space-y-4">
            <p className="text-base font-heading text-offwhite/70">
              Album tidak ditemukan.
            </p>
            <Link
              to="/discography"
              className="inline-block px-5 py-2.5 rounded-lg bg-[#FF5FA2] text-matteblack font-heading text-xs uppercase tracking-wider font-bold"
            >
              Kembali ke Discography
            </Link>
          </div>
        )}

        {/* Split-Screen Content */}
        {!loading && !error && album && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Kolom Kiri (Sticky Cover & Metadata) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="aspect-square w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-white/5">
                <img
                  src={album.cover_url}
                  alt={album.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase bg-[#FF5FA2]/20 text-[#FF5FA2] border border-[#FF5FA2]/40">
                    {formatAlbumType(album.album_type)}
                  </span>
                  {album.release_date && (
                    <span className="text-xs sm:text-sm font-mayeka tracking-wider text-[#FF9A6C]">
                      Released {album.release_date}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-title tracking-tight text-offwhite leading-tight">
                  {album.title}
                </h1>

                {album.description && (
                  <p className="text-sm sm:text-base font-body text-offwhite/80 leading-relaxed">
                    {album.description}
                  </p>
                )}
              </div>
            </div>

            {/* Kolom Kanan (Tracklist & Related Music Videos) */}
            <div className="lg:col-span-7 space-y-12">
              {/* Tracklist Section */}
              <div>
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/15">
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-offwhite">
                    Tracklist
                  </h2>
                  <span className="text-xs font-mayeka tracking-wider uppercase text-offwhite/60">
                    {sortedTracks.length} Tracks
                  </span>
                </div>

                {sortedTracks.length === 0 ? (
                  <p className="text-sm font-body text-offwhite/60 py-6">
                    Daftar lagu belum tersedia untuk album ini.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {sortedTracks.map((track, index) => (
                      <TrackRow
                        key={track.id || `${track.track_number}-${track.title}`}
                        track={track}
                        index={index}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Related Music Videos Section */}
              {musicVideos.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/15">
                    <h2 className="text-xl sm:text-2xl font-heading font-bold text-offwhite">
                      Music Videos
                    </h2>
                    <span className="text-xs font-mayeka tracking-wider uppercase text-[#FF9A6C]">
                      Era Visuals
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {musicVideos.map((mv) => {
                      const thumb =
                        mv.thumbnail_url ||
                        (mv.youtube_id
                          ? `https://img.youtube.com/vi/${mv.youtube_id}/hqdefault.jpg`
                          : '');

                      return (
                        <button
                          key={mv.id || mv.slug || mv.youtube_id}
                          type="button"
                          onClick={() => mv.youtube_id && setActiveVideo(mv)}
                          className="group text-left rounded-xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-[#FF5FA2] transition-all duration-300 cursor-pointer"
                        >
                          <div className="relative aspect-video w-full bg-white/5 overflow-hidden">
                            {thumb && (
                              <img
                                src={thumb}
                                alt={mv.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            )}
                            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                              <span className="w-12 h-12 rounded-full bg-[#FF5FA2]/90 text-matteblack flex items-center justify-center text-lg font-bold shadow-lg group-hover:scale-110 transition-transform">
                                ▶
                              </span>
                            </div>
                          </div>
                          <div className="p-3.5">
                            <p className="text-sm font-heading font-bold text-offwhite group-hover:text-[#FF5FA2] transition-colors line-clamp-1">
                              {mv.title}
                            </p>
                            {mv.release_date && (
                              <p className="text-xs font-mayeka text-offwhite/55 mt-1">
                                {mv.release_date}
                              </p>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Inline YouTube Modal Player (youtube-nocookie.com) */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-matteblack border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <h3 className="text-sm sm:text-base font-heading font-bold text-offwhite truncate pr-4">
                  {activeVideo.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="text-xs font-heading uppercase tracking-wider text-offwhite/70 hover:text-[#FF5FA2] cursor-pointer"
                >
                  Close ✕
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtube_id}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AlbumDetail;
