import rtbImage from '../assets/images/RTB.jpg';
import twiceBetweenImage from '../assets/images/twice-betweenjpg.jpg';
import misamoImage from '../assets/images/misamo.png';
import concertImage from '../assets/images/220425-TWICE-4TH-WORLD-TOUR-III-IN-JAPAN-Press-Photos-documents-7.jpeg';

/**
 * Data Berita & Kalender Terpusat (Centralized Mock Data):
 * 
 * Data ini terstruktur persis menyerupai skema tabel database PostgreSQL ('updates'):
 * - id: integer / uuid
 * - year: string
 * - month: string
 * - day: string
 * - weekday: string
 * - date: string
 * - title: string
 * - excerpt: string
 * - category: string
 * - member: string
 * - image: string / url
 */
export const allUpdatesData = [
  // --- TAHUN 2026 (Tahun Berjalan / Current Era) ---
  {
    id: 1,
    image: concertImage,
    category: 'World Stadium Tour',
    year: '2026',
    month: 'August',
    day: '24',
    weekday: 'MON',
    date: 'August 24, 2026',
    title: 'TWICE Announces 10th Anniversary World Stadium Tour',
    excerpt: 'Celebrating a historic decade with ONCE worldwide, kicking off with record-breaking stadium stages across Asia, the Americas, and Europe.'
  },
  {
    id: 2,
    image: twiceBetweenImage,
    category: 'Comeback Album',
    year: '2026',
    month: 'July',
    day: '17',
    weekday: 'FRI',
    date: 'July 17, 2026',
    title: 'TWICE Special Summer Album "ETERNAL MOMENTS" Announced',
    excerpt: 'The nine members unite for a vibrant summer anthem filled with nostalgic melodies and high-energy choreography.'
  },
  {
    id: 3,
    image: misamoImage,
    category: 'Sub-Unit Comeback',
    year: '2026',
    month: 'September',
    day: '08',
    weekday: 'TUE',
    date: 'September 8, 2026',
    title: 'MISAMO Unleashes 2nd Japanese Mini Album "HAUTE COUTURE"',
    excerpt: 'Mina, Sana, and Momo make their anticipated return, dominating Japanese Oricon charts and headlining major dome encores.'
  },
  {
    id: 4,
    image: rtbImage,
    category: 'Solo Project',
    year: '2026',
    month: 'October',
    day: '19',
    weekday: 'MON',
    date: 'October 19, 2026',
    title: '10th Debut Anniversary Gala & Exclusive ONCE Fan Meeting',
    excerpt: 'TWICE hosts a global live-streamed anniversary celebration with acoustic units, unreleased tracks, and heartfelt tributes.'
  },

  // --- TAHUN 2024 (Arsip / Archive) ---
  {
    id: 5,
    image: rtbImage,
    category: 'World Tour',
    year: '2024',
    month: 'August',
    day: '24',
    weekday: 'SAT',
    date: 'August 24, 2024',
    title: 'TWICE Announces World Tour "READY TO BE"',
    excerpt: 'The global stadium tour kicks off, bringing unforgettable stage performances across Asia, North America, and Europe.'
  },
  {
    id: 6,
    image: misamoImage,
    category: 'Sub-Unit',
    year: '2024',
    month: 'August',
    day: '12',
    weekday: 'MON',
    date: 'August 12, 2024',
    title: 'Mina, Sana, and Momo Make Historic Debut as "MISAMO"',
    excerpt: 'The Japanese sub-unit unleashes their first mini-album "Masterpiece", immediately topping physical and streaming charts.'
  },
  {
    id: 7,
    image: twiceBetweenImage,
    category: 'Release',
    year: '2024',
    month: 'July',
    day: '26',
    weekday: 'FRI',
    date: 'July 26, 2024',
    title: 'New Mini Album "BETWEEN 1&2" Hits #1 on Global Charts',
    excerpt: 'The record-breaking release showcases a mature musical evolution and received widespread critical acclaim.'
  },
  {
    id: 8,
    image: concertImage,
    category: 'Concert Encore',
    year: '2024',
    month: 'July',
    day: '15',
    weekday: 'MON',
    date: 'July 15, 2024',
    title: 'Historic Special Stadium Encore Announced in Tokyo & Osaka',
    excerpt: 'TWICE becomes the first foreign female group to headline major stadium encore stages in consecutive sellout shows.'
  },
  {
    id: 9,
    image: rtbImage,
    category: 'Solo Project',
    year: '2024',
    month: 'September',
    day: '06',
    weekday: 'FRI',
    date: 'September 6, 2024',
    title: 'Tzuyu Announces Solo Debut Mini Album "abouTZU"',
    excerpt: 'The maknae steps into the spotlight with an alluring conceptual teaser, displaying vocal versatility and elegance.'
  },
  {
    id: 10,
    image: misamoImage,
    category: 'Fashion & Media',
    year: '2024',
    month: 'September',
    day: '18',
    weekday: 'WED',
    date: 'September 18, 2024',
    title: 'Sana Named Global Ambassador for Luxury Brand Campaigns',
    excerpt: 'Sana attends Milan Fashion Week, generating global trending topics and headlining international fashion editorials.'
  },

  // --- TAHUN 2023 (Arsip / Archive) ---
  {
    id: 11,
    image: twiceBetweenImage,
    category: 'Milestone',
    year: '2023',
    month: 'October',
    day: '20',
    weekday: 'FRI',
    date: 'October 20, 2023',
    title: 'TWICE Celebrates 8th Anniversary with Special ONCE Fan Meeting',
    excerpt: 'An unforgettable evening of acoustic stages, heartwarming games, and deep gratitude shared between TWICE and fans worldwide.'
  },
  {
    id: 12,
    image: concertImage,
    category: 'Solo Debut',
    year: '2023',
    month: 'August',
    day: '18',
    weekday: 'FRI',
    date: 'August 18, 2023',
    title: 'Jihyo Releases Debut Solo Album "ZONE" and Title Track "Killin\' Me Good"',
    excerpt: 'Leader Jihyo proves her artistic range and vocal powerhouse capabilities with her highly praised first solo mini album.'
  }
];

export const ALL_MONTHS = [
  'All', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
