import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Standard utility function for combining class names with Tailwind merge.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Smooth Scroll page section
export const smoothScrollTo = (targetId, duration = 1150, offset = 80) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  const startPosition = window.scrollY;
  // Menghitung posisi tujuan dikurangi offset (misal tinggi navbar jika perlu)
  const targetPosition = target.getBoundingClientRect().top + startPosition - offset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  // Langsung meluncur sejak frame pertama, lalu melambat halus di akhir
  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    window.scrollTo({
      top: startPosition + distance * easeOutQuart(progress),
      behavior: 'instant', // Memastikan tidak bentrok dengan CSS scroll-behavior
    });

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  };

  requestAnimationFrame(animation);
};