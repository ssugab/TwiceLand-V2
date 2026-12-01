import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { allUpdatesData, ALL_MONTHS } from '../data/newsData';

/**
 * News Page Component (`/news`)
 * 
 * Halaman arsip mandiri yang memuat seluruh riwayat berita & agenda TWICE:
 * 1. Filter Multi-Tahun: All, 2026, 2024, 2023.
 * 2. Filter Kategori: All, World Tour, Release, Solo Project, Sub-Unit, Milestone.
 * 3. Search Bar: Pencarian judul dan teks berita secara instan.
 * 4. Layout responsif dengan padding-top khusus agar tidak tertutup Navbar fixed.
 */
const News = () => {
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Ekstrak daftar tahun unik
  const availableYears = useMemo(() => {
    return ['All', ...new Set(allUpdatesData.map((item) => item.year))];
  }, []);

  // Ekstrak daftar kategori unik
  const availableCategories = useMemo(() => {
    return ['All', ...new Set(allUpdatesData.map((item) => item.category))];
  }, []);

  // Filter gabungan (Tahun + Kategori + Pencarian Teks)
  const filteredNews = useMemo(() => {
    return allUpdatesData.filter((item) => {
      const matchYear = selectedYear === 'All' || item.year === selectedYear;
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch = searchQuery.trim() === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

      return matchYear && matchCategory && matchSearch;
    });
  }, [selectedYear, selectedCategory, searchQuery]);

  return (
    <div className="pt-28 pb-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto min-h-screen text-matteblack">

      {/* Header Halaman News */}
      <div className="mb-10 pb-6 border-b-2 border-black/10">
        <div className="flex items-center gap-3 mb-2">
          <span className="w-8 h-[3px] bg-accent" />
          <span className="text-xs md:text-sm font-heading tracking-widest uppercase text-accent font-bold">
            Archived Eras & Media Hub
          </span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-title text-matteblack tracking-tight">
          TWICE News & Timeline
        </h1>
        <p className="mt-2 text-sm sm:text-base text-matteblack/80 font-body max-w-2xl">
          Arsip berita lengkap, jadwal tur dunia, rilis diskografi, dan sejarah pencapaian TWICE dari tahun ke tahun.
        </p>
      </div>

      {/* Control Bar: Pencarian & Filter Tahun / Kategori */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 p-6 rounded-3xl bg-white shadow-lg border border-black/10">

        {/* Input Pencarian */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-matteblack/40 text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Cari berita atau agenda..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-black/5 border border-black/10 focus:outline-none focus:ring-2 focus:ring-accent font-body text-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-matteblack/50 hover:text-matteblack px-2 py-1"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Tahun & Kategori */}
        <div className="flex flex-wrap items-center gap-4">

          {/* Filter Tahun */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-black/5 border border-black/10">
            <span className="text-xs font-heading font-bold text-matteblack/70 px-2 uppercase">
              Year:
            </span>
            {availableYears.map((year) => {
              const isActive = selectedYear === year;
              return (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer ${isActive
                      ? 'bg-matteblack text-white shadow-md'
                      : 'text-matteblack/70 hover:text-matteblack'
                    }`}
                >
                  {year}
                </button>
              );
            })}
          </div>

          {/* Filter Kategori Dropdown / Pill */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-black/5 border border-black/10">
            <span className="text-xs font-heading font-bold text-matteblack/70 px-2 uppercase">
              Category:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-xs font-heading font-bold py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer"
            >
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* Grid Kartu Berita Arsip */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredNews.length > 0 ? (
            filteredNews.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col rounded-3xl bg-white shadow-md hover:shadow-xl border border-black/10 overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Image Frame */}
                <div className="relative h-52 w-full overflow-hidden bg-black/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Calendar Date Badge */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md rounded-2xl p-2 text-center shadow-md border border-black/10 min-w-[50px]">
                    <span className="block text-[10px] font-heading font-extrabold uppercase text-accent leading-none">
                      {item.month.slice(0, 3)}
                    </span>
                    <span className="block text-xl font-title text-matteblack leading-tight">
                      {item.day}
                    </span>
                    <span className="block text-[8px] font-heading text-matteblack/60 font-bold uppercase leading-none">
                      {item.year}
                    </span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-matteblack text-white text-[10px] font-heading font-bold uppercase tracking-wider shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-matteblack/50 font-body mb-2 block font-semibold">
                      {item.date}
                    </span>
                    <h3 className="text-lg font-heading font-bold text-matteblack group-hover:text-accent transition-colors leading-snug mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-matteblack/70 font-body line-clamp-3 leading-relaxed mb-6">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                    <span className="text-xs font-heading text-matteblack/50 uppercase tracking-wider font-semibold">
                      Year {item.year}
                    </span>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1 text-xs font-heading text-matteblack group-hover:text-accent font-bold tracking-wider uppercase transition-colors"
                    >
                      <span>Read Story</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))
          ) : (
            <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-black/10 shadow-sm">
              <p className="text-3xl mb-2">🔍</p>
              <h3 className="text-xl font-heading font-bold text-matteblack">Tidak ada berita ditemukan</h3>
              <p className="text-sm text-matteblack/60 mt-1">Coba sesuaikan kata kunci pencarian atau ganti filter tahun/kategori.</p>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

    </div>
  );
};

export default News;
