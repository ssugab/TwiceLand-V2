import React from 'react';

export const DiscographyGridSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 animate-pulse">
    {[...Array(8)].map((_, idx) => (
      <div
        key={idx}
        className="rounded-xl bg-white/[0.03] border border-white/10 p-3 space-y-3"
      >
        <div className="aspect-square w-full rounded-lg bg-white/10" />
        <div className="h-3 w-12 rounded bg-white/10" />
        <div className="h-5 w-3/4 rounded bg-white/10" />
      </div>
    ))}
  </div>
);

export const AlbumDetailSkeleton = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 animate-pulse">
    <div className="lg:col-span-5 space-y-5">
      <div className="aspect-square w-full rounded-2xl bg-white/10" />
      <div className="flex gap-3">
        <div className="h-6 w-24 rounded-full bg-white/10" />
        <div className="h-6 w-28 rounded-full bg-white/10" />
      </div>
      <div className="h-10 w-3/4 rounded-lg bg-white/10" />
      <div className="space-y-2">
        <div className="h-4 w-full rounded bg-white/10" />
        <div className="h-4 w-5/6 rounded bg-white/10" />
      </div>
    </div>
    <div className="lg:col-span-7 space-y-3">
      <div className="h-7 w-36 rounded bg-white/10 mb-4" />
      {[...Array(7)].map((_, idx) => (
        <div key={idx} className="h-14 w-full rounded-xl bg-white/10" />
      ))}
    </div>
  </div>
);
