'use client';

import { useEffect, useState } from 'react';
import { BASE_PATH } from '@/lib/site';

export const VIDEO_KEY = 'hebammen-video';
export const VIDEO_EVENT = 'hebammen-video-change';
export const VIDEOS = [1, 2, 3, 4, 5].map((n) => `${BASE_PATH}/videos/video-${n}.mp4`);

export function readVideo(): number {
  try {
    const n = Number(localStorage.getItem(VIDEO_KEY));
    return Number.isInteger(n) && n >= 0 && n < VIDEOS.length ? n : 0;
  } catch {
    return 0;
  }
}

// Fest eingestellt: Video 2. Fuer die Auswahl wieder ThemeSwitcher einbinden und auf null setzen.
const FIXED_VIDEO: number | null = 1;

export default function HeroVideo() {
  const [idx, setIdx] = useState(FIXED_VIDEO ?? 0);

  useEffect(() => {
    if (FIXED_VIDEO !== null) return;
    setIdx(readVideo());
    const on = () => setIdx(readVideo());
    window.addEventListener(VIDEO_EVENT, on);
    return () => window.removeEventListener(VIDEO_EVENT, on);
  }, []);

  return (
    <video
      key={idx}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      // Standbild sofort, das Video folgt
      poster={VIDEOS[idx].replace(".mp4", ".webp")}
      // Ausschnitt so gewählt, dass der Venenzugang am linken Bildrand nicht zu sehen ist
      className="hero-video bg-[#5f4a3c] w-full h-full object-cover object-[72%_50%] md:object-center md:scale-[1.4] md:origin-right"
    >
      <source src={VIDEOS[idx]} type="video/mp4" />
    </video>
  );
}
