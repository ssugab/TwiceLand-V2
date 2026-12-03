import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import TwiceLogo from './icons/TwiceLogo';
import { FaSpotify, FaYoutube, FaInstagram, FaTwitter } from "react-icons/fa";


/**
 * Footer Component
 * 
 * Features:
 * 1. SOLID MODERN MAGENTA BACKGROUND (#FF337A): Strictly NO dark glass in this section.
 * 2. High-energy celebratory atmosphere completing the TWICE official color journey:
 *    Hero (Peach) -> LatestComeback (Dark Glass) -> LatestUpdate (Solid Apricot) -> Members (Dark Glass) -> Footer (Solid Magenta).
 * 3. High-contrast typography: Crisp white and matte black.
 */
const Footer = () => {
  return (
    <footer
      className="relative pt-40 pb-16 px-4 sm:px-6 md:px-12 text-white overflow-hidden"
      style={{ backgroundColor: '#FF337A' }} // Solid Modern Neon Magenta
    >
      {/* Top Bridge: Dissolve dari Dark Glass (#120E16) ke Solid Magenta (#FF337A)
          Gradient multi-stop: dark → semi-dark → transparent, lalu warna Footer magenta mengambil alih */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10"
        style={{
          height: '10rem',
          background: 'linear-gradient(to bottom, #120E16 0%, #120E16 10%, rgba(18,14,22,0.7) 40%, rgba(18,14,22,0.2) 70%, transparent 100%)'
        }}
      />

      <div className="max-w-6xl mx-auto relative z-20">

        {/* Top Showcase Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/20">
          <div className="flex items-center gap-4">
            <NavLink
              to='/'
              className='flex items-center space-x-3 mr-5 will-change-transform'
            >
              <TwiceLogo
                className="w-22 h-auto text-accent
                  animate-neon-pulse
                  transition-all duration-300
                  hover:[animation-play-state:paused]
                  hover:scale-110
                  hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.95)]
                  cursor-pointer"
              />
            </NavLink>
            <div>
              <h2 className="text-3xl sm:text-4xl font-title leading-none">
                TWICELAND
              </h2>
              <p className="text-xs sm:text-sm font-heading tracking-widest uppercase text-white/90 mt-1">
                One In A Million
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {[
              { icon: FaSpotify, href: 'https://open.spotify.com/artist/7n2YcHowBYUVWzKQ4b3CJ7', label: 'Spotify', hover: 'hover:text-green-400' },
              { icon: FaYoutube, href: 'https://www.youtube.com/@TWICE', label: 'YouTube', hover: 'hover:text-red-400' },
              { icon: FaInstagram, href: 'https://www.instagram.com/twicetagram', label: 'Instagram', hover: 'hover:text-pink-300' },
              { icon: FaTwitter, href: 'https://twitter.com/JYPETWICE', label: 'Twitter', hover: 'hover:text-sky-300' },
            ].map(({ icon: Icon, href, label, hover }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`text-white ${hover} transition-colors duration-300`}
              >
                <Icon className="w-10 h-10" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10">
          <div>
            <h4 className="text-xs font-heading font-bold uppercase tracking-widest text-white/70 mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-sm font-body">
              <li><a href="#latest-comeback" className="hover:underline">Latest Updates</a></li>
              <li><a href="#latest-updates" className="hover:underline">News & Schedule</a></li>
              <li><a href="#members" className="hover:underline">Nine Members</a></li>
              <li><Link to="/discography" className="hover:underline">Discography</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-heading font-bold uppercase tracking-widest text-white/70 mb-3">
              Sub-Units & Solos
            </h4>
            <ul className="space-y-2 text-sm font-body">
              <li><span className="text-white/90">MISAMO</span></li>
              <li><span className="text-white/90">Nayeon Solo</span></li>
              <li><span className="text-white/90">Jihyo Solo</span></li>
              <li><span className="text-white/90">Tzuyu Solo</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-heading font-bold uppercase tracking-widest text-white/70 mb-3">
              Community
            </h4>
            <p className="text-xs font-body text-white/90 leading-relaxed">
              Made with passion for ONCE worldwide. Celebrating TWICE's historic music and journey.
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between text-xs text-white/80 font-body gap-4">
          <p>© {new Date().getFullYear()} Twiceland. Made by Xeloz.</p>
          <p className="font-heading">TWICE & JYP Entertainment.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
