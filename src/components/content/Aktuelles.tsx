'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ChevronRight, ChevronLeft, X } from 'lucide-react';
import Image from 'next/image';
import { AktuellesEntry } from '@/lib/content-types';
import { fetchAktuellesData } from '@/lib/google-api-client';
import { asset } from '@/lib/site';
import { useI18n, LOCALES } from '@/i18n/I18nProvider';

/** KI-generiertes Platzhalterbild für Beiträge ohne eigenes Foto (Nachweis im Impressum). */
const FALLBACK_BILD = '/aktuelles/fallback.webp';
const bildVon = (e: AktuellesEntry) => e.bildname || FALLBACK_BILD;

function formatDatum(datum: string, locale = 'de-DE'): string {
  if (!datum) return '';
  const d = new Date(datum);
  if (isNaN(d.getTime())) return datum;
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Aktuelles({ preloadedData }: { preloadedData?: AktuellesEntry[] }) {
  const { t, tc, lang } = useI18n();
  const [entries, setEntries] = useState<AktuellesEntry[]>(preloadedData || []);
  const [loading, setLoading] = useState(!preloadedData);
  const [selectedPost, setSelectedPost] = useState<AktuellesEntry | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    if (preloadedData) {
      setEntries(preloadedData);
      setLoading(false);
      return;
    }

    async function loadAktuelles() {
      try {
        const data = await fetchAktuellesData();
        setEntries(data || []);
      } catch (error) {
        console.error('Error fetching Aktuelles:', error);
      } finally {
        setLoading(false);
      }
    }
    loadAktuelles();
  }, [preloadedData]);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener('scroll', updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      ro.disconnect();
    };
  }, [entries, updateArrows]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedPost(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const scrollBy = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector('article') as HTMLElement | null;
    const amount = (card?.offsetWidth ?? 320) + (parseFloat(getComputedStyle(el).columnGap) || 0);
    el.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="py-12 md:py-20 bg-gradient-to-b from-white to-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-brand border-r-transparent"></div>
          </div>
        </div>
      </section>
    );
  }

  if (entries.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white to-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="inline-flex items-center gap-2 text-brand font-medium mb-4">
            <Calendar size={20} />
            <span>{t("Aktuelles")}</span>
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            {t("Neuigkeiten von uns")}
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            {t("Bleiben Sie informiert über aktuelle Ereignisse und wichtige Informationen.")}
          </p>
        </motion.div>

        <div className="relative" dir="ltr">
          {canScrollLeft && (
            <button
              onClick={() => scrollBy('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 z-10 w-11 h-11 rounded-full bg-white shadow-md border border-gray-100 hidden sm:flex items-center justify-center text-brand hover:bg-brand-soft hover:scale-110 transition-all duration-200"
              aria-label={t("Nach links scrollen")}
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <div
            ref={scrollRef}
            className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pt-3 pb-10 sm:-mx-6 sm:scroll-px-6 sm:gap-8 sm:px-6 lg:mx-0 lg:scroll-px-2 lg:px-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {entries.map((entry, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') setSelectedPost(entry); }}
                onClick={() => setSelectedPost(entry)}
                className={`group bg-white rounded-3xl overflow-hidden shadow-lg card-hover cursor-pointer flex-shrink-0 snap-start first:ms-auto last:me-auto self-start md:w-96 ${entries.length > 1 ? 'w-[86%] sm:w-80' : 'w-full max-w-96'}`}
              >
                {(
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <Image
                      src={asset(bildVon(entry))}
                      alt={tc(entry.titel)}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-sm font-medium">
                        <Clock size={14} />
                        {tc(entry.kategorie)}
                      </span>
                    </div>
                  </div>
                )}
                <div className="p-6" dir={lang === 'ar' ? 'rtl' : undefined}>
                  {entry.datum && (
                    <p className="text-sm text-brand font-medium mb-2">{formatDatum(entry.datum, LOCALES[lang])}</p>
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand transition-colors">
                    {tc(entry.titel)}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">{tc(entry.text)}</p>
                  <div className="flex items-center gap-2 text-brand font-medium group-hover:gap-3 transition-all">
                    <span>{t("Mehr erfahren")}</span>
                    <ChevronRight size={18} className="rtl:-scale-x-100" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {canScrollRight && (
            <button
              onClick={() => scrollBy('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 z-10 w-11 h-11 rounded-full bg-white shadow-md border border-gray-100 hidden sm:flex items-center justify-center text-brand hover:bg-brand-soft hover:scale-110 transition-all duration-200"
              aria-label={t("Nach rechts scrollen")}
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        {/* Post Detail Modal */}
        {selectedPost && (
          <div
            className="modal fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-full sm:max-h-[90dvh] overflow-hidden"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-3 end-3 z-10 w-11 h-11 rounded-full bg-black/45 backdrop-blur-sm hover:bg-black/60 flex items-center justify-center transition-colors text-white"
                aria-label={t("Schließen")}
              >
                <X size={20} />
              </button>
              <div className="w-full overflow-y-auto overscroll-contain">
              {(
                <div className="aspect-[16/9] short:aspect-auto short:h-32 relative">
                  <Image
                    src={asset(bildVon(selectedPost))}
                    alt={tc(selectedPost.titel)}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              )}
              <div className="p-6 sm:p-8 md:p-12">
                <div className="mb-5">
                  <div>
                    {selectedPost.datum && (
                      <p className="text-sm text-brand font-medium mb-2">{formatDatum(selectedPost.datum, LOCALES[lang])}</p>
                    )}
                    {selectedPost.kategorie && (
                      <span className="inline-flex items-center gap-1 bg-brand-soft px-3 py-1.5 rounded-full text-brand text-sm font-medium">
                        <Clock size={14} />
                        {tc(selectedPost.kategorie)}
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                  {tc(selectedPost.titel)}
                </h2>

                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {tc(selectedPost.text)}
                  </p>
                </div>
              </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
