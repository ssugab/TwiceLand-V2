import React, { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { assets } from '../assets/assets'
import TwiceLogo from './icons/TwiceLogo'

const Navbar = () => {
  const navLinks = [
    { name: 'Profile', path: '/profile' },
    { name: 'Discography', path: '/discography' },
    { name: 'Music Videos', path: '/music-videos' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'News', path: '/news' },
  ];

  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      // Jarak scroll (dalam px) yang dibutuhkan hingga menu benar-benar sampai di atas
      const maxScroll = 280;
      const currentScroll = window.scrollY;

      // Membatasi nilai antara 0 (paling atas) hingga 1 (selesai transisi)
      const progress = Math.min(Math.max(currentScroll / maxScroll, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Jika bukan di Home, paksa progress ke 1 (posisi navbar normal)
  const effectiveProgress = isHomePage ? scrollProgress : 1;
  const isScrolled = effectiveProgress > 0.99; // Background navbar muncul saat menu hampir sampai atas

  // Hitung posisi Y secara dinamis: dari 42vh turun perlahan ke 0vh
  const currentTranslateY = (1 - effectiveProgress) * 4;

  return (
    <div className='fixed top-0 left-0 right-0 z-50 flex justify-center items-start pointer-events-none'>
      {/* Notch Island Container */}
      <div className='relative flex items-start pointer-events-auto'>

        {/* Sayap Lengkung Kiri Atas (Inverted Curve Left) */}
        <div
          className={`absolute top-0 -left-6 w-6 h-6 pointer-events-none transition-all duration-500 ease-in-out overflow-hidden
            ${isScrolled ? 'opacity-100' : 'opacity-0'}`}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-matteblack">
            <path d="M24 0 L24 24 A 24 24 0 0 0 0 0 Z" />
          </svg>
        </div>

        {/* Main Navbar Bar */}
        <div
          className={`max-w-5xl px-10 py-2.5 flex justify-between items-center transition-colors duration-500 ease-in-out
            rounded-b-3xl rounded-t-none
            ${isScrolled
              ? 'bg-matteblack shadow-lg border-b border-accent'
              : 'bg-transparent ease-out border-transparent'
            }`}
        >
          {/* Logo TWICE */}
          <NavLink
            to='/'
            style={{
              transform: `translateY(${currentTranslateY}vh)`,
            }}
            className='flex items-center space-x-3 mr-14 will-change-transform'
          >
            <TwiceLogo
              className={`w-10 h-auto text-accent transition-all duration-300 hover:scale-110 animate-neon-pulse`
              }
              glow={isHomePage}
            />
          </NavLink>

          {/* Menu Navigasi: Bergerak real-time mengikuti scroll */}
          <div
            style={{
              transform: `translateY(${currentTranslateY}vh)`,
            }}
            className='flex items-center space-x-8 will-change-transform'
          >
            {navLinks.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) => `
                  text-sm font-mayeka transition-colors duration-300 relative
                  ${isActive
                    ? 'text-accent2' // Warna aktif
                    : isScrolled ? 'text-offwhite/90 hover:text-white' : 'text-offwhite drop-shadow-md'
                  }
                `}
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Sayap Lengkung Kanan Atas (Inverted Curve Right) */}
        <div
          className={`absolute top-0 -right-6 w-6 h-6 pointer-events-none transition-all duration-500 ease-in-out flex
            ${isScrolled ? 'opacity-100' : 'opacity-0'}`}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-matteblack">
            <path d="M0 0 L0 24 A 24 24 0 0 1 24 0 Z" />
          </svg>
        </div>

      </div>
    </div>
  )
}

export default Navbar