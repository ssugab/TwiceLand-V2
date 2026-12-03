import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const formatAlbumType = (type) => {
  if (!type) return 'ALBUM';
  return String(type).replace(/_/g, ' ').toUpperCase();
};

const AlbumCard = ({ album }) => {
  const releaseYear = album.release_date
    ? String(album.release_date).slice(0, 4)
    : '';

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative"
    >
      {/* ✅ FIX #3 — `overflow-hidden` pada Link (padding box) → vinil
          di-clip tepat di tepi padding, tidak "melayang" di luar card
          dan tidak memotong border-radius secara janggal.
          Box-shadow glow tetap tampil karena box-shadow BUKAN descendant. */}
      <Link
        to={`/discography/${album.slug}`}
        className="block relative rounded-xl bg-white/[0.03] border border-white/10
                   group-hover:border-[#FF5FA2]
                   group-hover:shadow-[0_0_24px_rgba(255,95,162,0.22)]
                   transition-all duration-300 p-3 overflow-hidden"
      >
        {/* Cover & Peeking Vinyl Wrapper */}
        <div className="relative mb-4">
          {/* ✅ FIX #4 — Peek dikurangi dari `translate-x-5` (1.25rem) ke
              `translate-x-3` (0.75rem = tebal p-3) supaya tetap dalam clip area.
              Hidden di mobile (di bawah sm) agar tidak overflow pada card sempit. */}
          <div
            className="hidden sm:flex absolute top-1/2 -translate-y-1/2 right-0
                       w-[82%] aspect-square rounded-full z-0
                       opacity-0 translate-x-0 group-hover:opacity-90 group-hover:translate-x-3
                       transition-all duration-300 items-center justify-center pointer-events-none"
            style={{
              background:
                'repeating-radial-gradient(circle at center, #18141c 0px, #18141c 2px, #2a2431 3px, #120E16 5px)',
            }}
          >
            <div className="w-7 h-7 rounded-full bg-[#FF5FA2]/80 border border-white/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#120E16]" />
            </div>
          </div>

          {/* Album Cover (z-10 menutupi vinyl z-0) */}
          <div className="relative z-10 aspect-square w-full rounded-lg overflow-hidden bg-white/5 border border-white/10">
            <img
              src={album.cover_url}
              alt={album.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md text-[10px] font-heading font-bold tracking-wider uppercase bg-[#120E16]/85 text-[#FF9A6C] border border-white/15 backdrop-blur-sm">
              {formatAlbumType(album.album_type)}
            </span>
          </div>
        </div>

        {/* Metadata */}
        <div className="space-y-1 px-0.5">
          {releaseYear && (
            <p className="text-xs font-mayeka tracking-wider text-offwhite/55">
              {releaseYear}
            </p>
          )}
          <h3 className="text-base sm:text-lg font-heading font-bold text-offwhite group-hover:text-[#FF5FA2] transition-colors line-clamp-1">
            {album.title}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
};

export default AlbumCard;