import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TrackRow = ({ track, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  const trackNumber = String(track.track_number ?? index + 1).padStart(2, '0');
  const composers = Array.isArray(track.composers) ? track.composers : [];
  const producers = Array.isArray(track.producers) ? track.producers : [];
  const hasCredits = composers.length > 0 || producers.length > 0;
  const isTitleTrack = Boolean(track.is_title_track);

  return (
    <div
      className={`rounded-xl border transition-colors duration-200 overflow-hidden ${
        isTitleTrack
          ? 'bg-[#FF5FA2]/10 border-white/15 border-l-4 border-l-[#FF5FA2]'
          : 'bg-white/[0.03] border-white/10 hover:border-white/25'
      }`}
    >
      <button
        type="button"
        onClick={() => hasCredits && setIsOpen((prev) => !prev)}
        aria-expanded={hasCredits ? isOpen : undefined}
        className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left ${
          hasCredits ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <span className="text-xs sm:text-sm font-mayeka tracking-wider text-offwhite/50 w-6 shrink-0">
            {trackNumber}
          </span>
          <span className="text-sm sm:text-base font-heading font-semibold text-offwhite truncate">
            {track.title}
          </span>
          {isTitleTrack && (
            <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-heading font-bold tracking-widest uppercase bg-[#FF9A6C]/20 text-[#FF9A6C] border border-[#FF9A6C]/40">
              TITLE
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {track.duration && (
            <span className="text-xs sm:text-sm font-mayeka text-offwhite/60">
              {track.duration}
            </span>
          )}
          {hasCredits && (
            <span
              className={`text-xs text-offwhite/50 transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-[#FF5FA2]' : ''
              }`}
            >
              ▾
            </span>
          )}
        </div>
      </button>

      {/* Collapsible Credits Accordion */}
      <AnimatePresence initial={false}>
        {isOpen && hasCredits && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-body text-offwhite/75">
              {composers.length > 0 && (
                <div>
                  <span className="block text-[10px] font-heading uppercase tracking-widest text-[#FF9A6C] mb-1">
                    Composers
                  </span>
                  <p>{composers.join(', ')}</p>
                </div>
              )}
              {producers.length > 0 && (
                <div>
                  <span className="block text-[10px] font-heading uppercase tracking-widest text-[#FF5FA2] mb-1">
                    Producers
                  </span>
                  <p>{producers.join(', ')}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TrackRow;
