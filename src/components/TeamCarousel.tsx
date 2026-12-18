'use client';

import { memo, useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { asset } from '@/lib/site';
import { useI18n } from '@/i18n/I18nProvider';

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

interface TeamCarouselProps {
  team: TeamMember[];
}

const MemberCard = memo(function MemberCard({ member, priority = false, doppelt = false }: { member: TeamMember; priority?: boolean; doppelt?: boolean }) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  // Die Seite ist statisch vorgerendert: Das Bild ist oft schon geladen, bevor
  // React onLoad anhaengt – dann kaeme das Ereignis nie an. Deshalb beim
  // Einhaengen pruefen, ob es bereits fertig ist.
  const imgRef = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setImgLoaded(true);
  }, []);

  return (
    <article aria-hidden={doppelt || undefined} className="group/card flex-shrink-0 w-[200px]">
      <div className="relative rounded-3xl overflow-hidden card-hover w-full h-[267px]">
        {!imgError && member.image ? (
          <img
            ref={imgRef}
            src={asset(member.image)}
            alt={`${member.name} - ${member.role}`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover/card:scale-110 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              console.error(`[TeamCarousel] Bild fehlgeschlagen: ${member.image}`);
              setImgError(true);
            }}
          />
        ) : null}
        {/* Placeholder while loading or on error */}
        {(!imgLoaded || imgError) && (
          <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-brand/40 flex items-center justify-center">
            <span className="text-4xl text-white/60 font-bold">
              {member.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
        {/* Glassmorphism name overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/10 backdrop-blur-md border-t border-white/20">
          <h3 className="text-lg font-bold text-white drop-shadow-lg leading-tight">
            {member.name.split(' ')[0]}<br />
            {member.name.split(' ').slice(1).join(' ')}
          </h3>
        </div>
      </div>
    </article>
  );
});

const CARD_WIDTH = 224; // 200px card + 24px gap (gap-6)
const SCROLL_SPEED = 0.5; // px per frame

export default function TeamCarousel({ team }: TeamCarouselProps) {
  const { t } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Erst bewegen und Bilder vorladen, wenn das Karussell in die Naehe kommt
  const rootRef = useRef<HTMLDivElement>(null);
  const sichtbarRef = useRef(false);
  const [nah, setNah] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;
    const io = new IntersectionObserver(([e]) => {
      sichtbarRef.current = e.isIntersecting;
      if (e.isIntersecting) setNah(true);
    }, { rootMargin: '400px' });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  // Duplicate the team so the marquee can loop seamlessly
  const displayTeam = team.length > 0 ? [...team, ...team] : [];
  const singleSetWidth = team.length * CARD_WIDTH;

  const applyTransform = useCallback(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    }
    if (team.length > 0) {
      const idx = Math.floor(offsetRef.current / CARD_WIDTH) % team.length;
      setCurrentIndex(((idx % team.length) + team.length) % team.length);
    }
  }, [team.length]);

  // Continuous auto-scroll using requestAnimationFrame
  useEffect(() => {
    if (team.length === 0) return;

    // Wer Bewegung reduziert, blaettert nur per Wischen oder Pfeil
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tick = () => {
      if (!pausedRef.current && sichtbarRef.current) {
        offsetRef.current += SCROLL_SPEED;
        if (offsetRef.current >= singleSetWidth) {
          offsetRef.current -= singleSetWidth;
        }
        applyTransform();
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [team.length, singleSetWidth, applyTransform]);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  const step = (dir: number) => {
    let next = offsetRef.current + dir * CARD_WIDTH;
    if (next < 0) next += singleSetWidth;
    if (next >= singleSetWidth) next -= singleSetWidth;
    offsetRef.current = next;
    if (trackRef.current) {
      trackRef.current.style.transition = 'transform 0.4s ease';
      applyTransform();
      window.setTimeout(() => {
        if (trackRef.current) trackRef.current.style.transition = '';
      }, 400);
    }
  };

  // Wischen mit dem Finger; senkrechtes Scrollen bleibt beim Browser (touch-pan-y)
  const dragX = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    dragX.current = e.clientX;
    pause();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragX.current === null) return;
    const next = offsetRef.current + dragX.current - e.clientX;
    dragX.current = e.clientX;
    offsetRef.current = ((next % singleSetWidth) + singleSetWidth) % singleSetWidth;
    applyTransform();
  };
  const onPointerEnd = () => {
    if (dragX.current === null) return;
    dragX.current = null;
    resume();
  };

  if (team.length === 0) return null;

  return (
    <div
      ref={rootRef}
      className="relative group"
      dir="ltr"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') pause(); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') resume(); }}
    >
      {/* Carousel Container */}
      <div
        className="relative -mx-4 overflow-hidden touch-pan-y sm:mx-0"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={onPointerEnd}
      >
        {/* Edge blur overlays for smooth fade effect */}
        <div className="absolute inset-y-0 left-0 w-6 sm:w-20 lg:w-32 bg-gradient-to-r from-brand-cream via-brand-cream/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-6 sm:w-20 lg:w-32 bg-gradient-to-l from-brand-cream via-brand-cream/80 to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden py-2">
          <div
            ref={trackRef}
            className="flex gap-6 will-change-transform"
          >
            {displayTeam.map((member, index) => (
              <MemberCard
                key={`${member.name}-${index}`}
                member={member}
                priority={nah && index < 12}
                doppelt={index >= team.length}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => step(-1)}
          className="w-12 h-12 shrink-0 rounded-full bg-brand text-white flex items-center justify-center hover:bg-brand-dark transition-all hover:scale-110 shadow-lg"
          aria-label={t("Vorheriges Teammitglied")}
        >
          <ChevronLeft size={24} />
        </button>

        {/* Progress Indicator */}
        <div className="flex gap-1 items-center">
          <span className="whitespace-nowrap text-sm tabular-nums text-gray-600 mr-2">
            {currentIndex + 1} / {team.length}
          </span>
          <div className="w-24 sm:w-32 h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand"
              animate={{ width: `${((currentIndex + 1) / team.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <button
          onClick={() => step(1)}
          className="w-12 h-12 shrink-0 rounded-full bg-brand text-white flex items-center justify-center hover:bg-brand-dark transition-all hover:scale-110 shadow-lg"
          aria-label={t("Nächstes Teammitglied")}
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
