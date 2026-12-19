'use client';

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Heart,
  Baby,
  Users,
  Clock,
  Star,
  Instagram,
  ChevronDown,
  ArrowRight,
  Play,
  Shield,
  Calendar,
  HelpCircle,
  Film,
  Check,
} from "lucide-react";
import Aktuelles from "@/components/content/Aktuelles";
import TeamCarousel from "@/components/TeamCarousel";
import { PopupLink, Popups } from "@/components/Popups";
import KontaktDaten from "@/components/inhalte/KontaktDaten";
import UeberUnsText from "@/components/inhalte/UeberUnsText";
import { KarteNachKlick } from "@/components/KlickInhalt";
import { CookieEinstellungen } from "@/components/Einwilligung";
import content from "@/data/content.json";
import instagram from "@/data/instagram.json";
import HeroVideo from "@/components/HeroVideo";
import { BASE_PATH, LOGO, asset, kontakt, links } from "@/lib/site";
import { LANGUAGES, LOCALES, useI18n } from "@/i18n/I18nProvider";
import { pfad } from "@/lib/themen";
import type { AktuellesEntry, ReviewEntry } from "@/lib/content-types";

const PEXELS_IMAGES = {
  about: `${BASE_PATH}/Hebammen Bilder/Gruppe.webp`,
};

const GEBURTSANMELDUNG_URL = links.geburtsanmeldung;

type InstagramPost = { id: string; image: string; caption: string; permalink: string; timestamp?: string };

// Kurztext fuer die Vorschau: Hashtags und Zeilenumbrueche entfernen
const kurzText = (caption: string) =>
  caption.replace(/#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim();
const instagramPosts = (instagram.posts ?? []) as InstagramPost[];


export default function Startseite() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  const [activeSection, setActiveSection] = useState("home");
  const [expandedReviews, setExpandedReviews] = useState<Set<number>>(new Set());

  // Inhalte werden beim Build eingebacken (siehe scripts/fetch-content.mjs).
  // Dadurch ist die Seite SOFORT da – kein Live-Abruf, kein Ladebalken.
  const team = content.team;
  const aktuellesData = content.aktuelles as AktuellesEntry[];
  const googleReviews = content.reviews as ReviewEntry[];
  const overallRating = content.overallRating || 4.9;
  const totalReviews = content.totalReviews || 0;
  const { lang: selectedLanguage, t, tc } = useI18n();
  const dateLocale = LOCALES[selectedLanguage];
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const FLAGS: Record<string, React.ReactNode> = {
    de: <svg viewBox="0 0 3 2" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="3" height="2" fill="#000"/><rect y="0.666" width="3" height="0.666" fill="#DD0000"/><rect y="1.333" width="3" height="0.666" fill="#FFCE00"/></svg>,
    ar: <svg viewBox="0 0 3 2" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="3" height="2" fill="#006C35"/><path d="M0.45,0.62 q0.1,-0.2 0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0 M0.7,0.85 q0.1,-0.18 0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0 t0.2,0" fill="none" stroke="#FFF" strokeWidth="0.08" strokeLinecap="round"/><path d="M0.5,1.38 H2.35 L2.5,1.45 L2.35,1.52 H0.5 Z" fill="#FFF"/><rect x="2.3" y="1.3" width="0.08" height="0.3" fill="#FFF"/><rect x="0.5" y="1.4" width="1.85" height="0.04" fill="#006C35"/></svg>,
    pl: <svg viewBox="0 0 3 2" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="3" height="2" fill="#DC143C"/><rect width="3" height="1" fill="#FFF"/></svg>,
    en: <svg viewBox="0 0 60 30" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFF" strokeWidth="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4"/><path d="M30,0 v30 M0,15 h60" stroke="#FFF" strokeWidth="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/></svg>,
    fr: <svg viewBox="0 0 3 2" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="1" height="2" fill="#002395"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#ED2939"/></svg>,
    es: <svg viewBox="0 0 3 2" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="3" height="2" fill="#AA151B"/><rect y="0.5" width="3" height="1" fill="#F1BF00"/></svg>,
    ru: <svg viewBox="0 0 3 2" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="3" height="2" fill="#FFF"/><rect y="0.666" width="3" height="0.666" fill="#0039A6"/><rect y="1.333" width="3" height="0.666" fill="#D52B1E"/></svg>,
    tr: <svg viewBox="0 0 3 2" className="w-7 h-4.5 rounded-sm overflow-hidden"><rect width="3" height="2" fill="#E30A17"/><circle cx="0.833" cy="1" r="0.5" fill="#FFF"/><circle cx="0.958" cy="1" r="0.4" fill="#E30A17"/><polygon points="1.54,1 1.3673,1.0562 1.3673,1.2378 1.2605,1.0908 1.0877,1.147 1.1945,1 1.0877,0.853 1.2605,0.9092 1.3673,0.7622 1.3673,0.9438" fill="#FFF"/></svg>,
  };
  const languages = LANGUAGES.map((l) => ({ ...l, svgFlag: FLAGS[l.code] }));

useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["home", "leistungen", "team", "ueber-uns", "kontakt"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Close language dropdown on outside click
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.language-selector')) {
        setShowLanguageDropdown(false);
      }
      // composedPath statt closest: das Menue-Icon wird beim Klick ausgetauscht
      if (!event.composedPath().some((n) => n instanceof Element && n.tagName === 'HEADER')) setIsMobileMenuOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMobileMenuOpen(false);
      setShowLanguageDropdown(false);
    };
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);


  const navLinks = [
    { href: "#home", label: "Start" },
    { href: "#leistungen", label: "Leistungen" },
    { href: "#team", label: "Team" },
    { href: "#ueber-uns", label: "Über uns" },
    { href: "#kontakt", label: "Kontakt" },
  ];

  const services = [
    {
      icon: Baby,
      title: "Vor der Geburt",
      popup: "vor-der-geburt" as const,
      alt: "Hebamme tastet den Bauch einer Schwangeren im Marienhospital Bonn ab",
      description: "Intensive Vorbereitung auf die Geburt mit bewährten Methoden und einfühlsamer Begleitung.",
      image: `${BASE_PATH}/Hebammen Bilder/vorgeburt/446934_415242dd384f414da7debbc433c51982~mv2.webp`,
    },
    {
      icon: Heart,
      title: "Während der Geburt",
      popup: "waehrend-der-geburt" as const,
      alt: "Kreißsaal im Marienhospital Bonn mit Entbindungsbett und CTG-Gerät",
      description: "Die Geburt ist ein individuelles und unvergessliches Erlebnis. Wir stehen Ihnen mit unserer Expertise zur Seite.",
      image: `${BASE_PATH}/Hebammen Bilder/geburt/446934_ff804781dba14fbe9da38c9421ddb2f4~mv2.webp`,
    },
    {
      icon: Users,
      title: "Nach der Geburt",
      popup: "nach-der-geburt" as const,
      alt: "Fußabdruck eines Neugeborenen, Maßband und Kamera auf dem Wickeltisch",
      description: "Kompetente und einfühlsame Begleitung für einen guten Start in das neue Familienleben.",
      image: `${BASE_PATH}/Hebammen Bilder/nachgeburt/446934_78c921d93b4d47f4b6c3c6760bd5cedc~mv2.webp`,
    },
    {
      icon: Shield,
      title: "Hebammenliste",
      popup: "hebammenliste" as const,
      alt: "Mutter hält ihr Neugeborenes zu Hause auf dem Sofa im Arm",
      description: "Finden Sie die passende Hebamme aus unserem Team mit allen Kontaktdaten und Tätigkeitsbereichen.",
      image: asset('/bilder/zuhause-mutter-kind.webp'),
    },
  ];

  const stats = [
    { number: "2000+", label: "Geburten jährlich" },
    { number: "100%", label: "Hingabe" },
    { number: "24/7", label: "Erreichbarkeit" },
  ];

  const solid = isScrolled || isMobileMenuOpen;

  return (
    <div className="min-h-screen bg-white overflow-x-clip">

      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-effect shadow-lg py-2"
            : "bg-transparent py-4"
        }`}
        role="banner"
      >
        {/* Weisse Leiste schiebt auf Hero-Ebene beim Oeffnen von rechts herein */}
        <AnimatePresence>
          {isMobileMenuOpen && !isScrolled && (
            <motion.div
              aria-hidden
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              className="lg:hidden absolute inset-0 glass-effect shadow-lg"
            />
          )}
        </AnimatePresence>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pe-32 min-[1500px]:pe-8" aria-label={t("Hauptnavigation")}>
          <div className="relative flex items-center justify-between">
            <a href="#home" className="flex items-center gap-3 group" aria-label={t("Zur Startseite")}>
              <div className={`relative w-14 h-14 sm:w-16 sm:h-16 transition-all duration-700 group-hover:scale-105 ${solid ? "opacity-100" : "opacity-0"}`}>
                <Image
                  src={LOGO}
                  alt={t("Hebammen am Marienhospital Bonn Logo")}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 150px, 200px"
                  priority
                />
              </div>
              <div className={`hidden sm:block lg:hidden xl:block transition-all duration-700 ${solid ? "opacity-100" : "opacity-0"}`}>
                <p className={`font-semibold text-lg transition-colors ${solid ? "text-brand" : "text-white"}`}>
                  Hebammen am Marienhospital
                </p>
                <p className={`text-sm transition-colors ${solid ? "text-brand-dark" : "text-white/80"}`}>
                  Sanne, Wald &amp; Partnerinnen
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex shrink-0 items-center gap-6 whitespace-nowrap min-[1500px]:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative font-medium transition-colors hover:text-brand ${
                    solid ? "text-gray-700" : "text-white"
                  } ${activeSection === link.href.slice(1) ? "text-brand" : ""}`}
                >
                  {t(link.label)}
                  {activeSection === link.href.slice(1) && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand"
                    />
                  )}
                </a>
              ))}
              <a
                href={`tel:${kontakt.pforte.tel}`}
                aria-label={t("Anrufen")}
                className="flex items-center gap-2 bg-brand text-white px-3 xl:px-5 py-2.5 rounded-full font-medium hover:bg-brand-dark transition-all hover:shadow-lg hover:scale-105"
              >
                <Phone size={18} />
                <span className="hidden xl:inline">{t("Anrufen")}</span>
              </a>

            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => { setMobileLangOpen(false); setIsMobileMenuOpen(!isMobileMenuOpen); }}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                solid ? "text-brand" : "text-white"
              }`}
              aria-label={isMobileMenuOpen ? t("Menü schließen") : t("Menü öffnen")}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 48 }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              className="lg:hidden absolute top-full start-auto end-0 w-[min(15rem,100vw)] glass-effect shadow-xl rounded-bl-3xl max-h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain"
            >
              <div className="flex flex-col px-6 py-4 gap-1">
                {navLinks.map((link) => {
                  const a = (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex min-h-11 flex-1 items-center text-gray-700 font-medium py-2 hover:text-brand transition-colors"
                    >
                      {t(link.label)}
                    </a>
                  );
                  return link.href === "#kontakt" ? (
                    <div key={link.href} className="flex items-center gap-2">
                      {a}
                      <a
                        href={`tel:${kontakt.pforte.tel}`}
                        aria-label={t("Anrufen")}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-dark transition-colors"
                      >
                        <Phone size={18} />
                      </a>
                    </div>
                  ) : a;
                })}
                {/* Mobile Language Selector */}
                <div className="mt-3 pt-3 border-t border-gray-100 language-selector">
                <button
                  onClick={() => setMobileLangOpen(!mobileLangOpen)}
                  aria-expanded={mobileLangOpen}
                  aria-label={t("Sprache auswählen")}
                  className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  <span className="w-7 h-4.5 shrink-0">{languages.find(l => l.code === selectedLanguage)?.svgFlag}</span>
                  <span className="flex-1 text-start">{languages.find(l => l.code === selectedLanguage)?.name}</span>
                  <ChevronDown size={18} className={`transition-transform ${mobileLangOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileLangOpen && <div className="grid grid-cols-2 gap-2 mt-2">
                  {languages.map((lang) => (
                    <a
                      key={lang.code}
                      lang={lang.code}
                      hrefLang={lang.code}
                      href={pfad(lang.code)}
                      aria-current={selectedLanguage === lang.code ? "true" : undefined}
                      className={`flex min-h-11 items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-gray-700 transition-all ${
                        selectedLanguage === lang.code
                          ? "bg-brand/10 ring-1 ring-brand/30 font-semibold text-brand"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <span className="w-7 h-4.5 shrink-0">
                        {lang.svgFlag}
                      </span>
                      <span className="truncate">{lang.name}</span>
                    </a>
                  ))}
                </div>}
                </div>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </nav>

        {/* Language Selector - absolut rechtsbündig, nur Desktop */}
        <div className="absolute end-4 top-0 bottom-0 hidden lg:flex items-center language-selector">
          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setShowLanguageDropdown(!showLanguageDropdown); }}
              className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all border ${
                isScrolled
                  ? "border-gray-200 hover:border-brand/30 hover:bg-brand/5"
                  : "border-white/30 hover:border-white/60 hover:bg-white/10"
              }`}
              aria-label={t("Sprache auswählen")}
            >
              <div className="w-7 h-4.5 leading-none">
                {languages.find(l => l.code === selectedLanguage)?.svgFlag}
              </div>
              <ChevronDown size={16} className={`transition-transform ${
                isScrolled ? "text-gray-500" : "text-white/80"
              } ${showLanguageDropdown ? "rotate-180" : ""}`} />
            </button>
            {showLanguageDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full end-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 min-w-[180px]"
              >
                <div className="py-1">
                  {languages.map((lang) => (
                    <a
                      key={lang.code}
                      lang={lang.code}
                      hrefLang={lang.code}
                      href={pfad(lang.code)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 transition-colors text-left ${
                        selectedLanguage === lang.code
                          ? "bg-brand/5 text-brand"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div className="w-7 h-4.5">
                        {lang.svgFlag}
                      </div>
                      <span className="text-sm font-medium">{lang.name}</span>
                      {selectedLanguage === lang.code && (
                        <Check size={14} className="ml-auto text-brand" />
                      )}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section id="home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-32 sm:pb-36">
          {/* Video Background */}
          <div className="absolute inset-0 z-0 bg-[#5f4a3c]">
            <HeroVideo />
            <div className="video-overlay" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-6 py-2.5 rounded-full text-white text-lg sm:text-xl font-medium">
                <span>{t("Herzlich willkommen bei uns")}</span>
              </div>

              <h1 className="text-3xl min-[360px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl [@media(max-height:500px)]:text-4xl font-bold text-white leading-tight">
                {t("Ihre Hebammen am")}
                <span className="block text-brand-soft">{t("Marienhospital Bonn")}</span>
              </h1>

              <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/90 leading-relaxed">
                {t("Die Geburt ist ein individuelles und unvergessliches Erlebnis. Wir begleiten Sie einfühlsam und kompetent auf diesem besonderen Weg.")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a
                  href="#kontakt"
                  className="group inline-flex items-center justify-center gap-2 bg-brand text-white px-5 sm:px-8 py-4 rounded-full font-semibold text-base min-[360px]:text-lg hover:bg-brand-dark transition-all hover:shadow-2xl hover:scale-105"
                >
                  <span>{t("Kontakt aufnehmen")}</span>
                  <ArrowRight size={20} className="rtl:-scale-x-100 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#leistungen"
                  className="group inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm text-white px-5 sm:px-8 py-4 rounded-full font-semibold text-base min-[360px]:text-lg hover:bg-white/30 transition-all border border-white/30"
                >
                  <Play size={20} />
                  <span>{t("Mehr erfahren")}</span>
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Stats Section */}
        <section className="relative -mt-20 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-effect rounded-3xl shadow-2xl px-2 py-6 sm:p-8 md:p-12"
          >
            <div className="grid grid-cols-3 gap-1 sm:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="min-w-0 text-center"
                >
                  <p className="text-2xl min-[360px]:text-3xl md:text-4xl font-bold text-brand" dir="ltr">{stat.number}</p>
                  <p className="text-gray-600 mt-1 text-xs min-[360px]:text-sm md:text-base">{t(stat.label)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Aktuelles Section */}
        <Aktuelles preloadedData={aktuellesData} />

        {/* Services Section */}
        <section id="leistungen" className="py-12 md:py-20 bg-gradient-to-b from-white to-brand-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-14"
            >
              <span className="inline-flex items-center gap-2 text-brand font-medium mb-4">
                <span>{t("Unsere Leistungen")}</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                {t("Rundum gut betreut")}
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-gray-600">
                {t("Von der Schwangerschaft bis zur Nachsorge – wir begleiten Sie in jeder Phase mit Fachwissen und Herz.")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <motion.article
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-lg card-hover"
                >
                  <PopupLink popup={service.popup} className="block h-full">
                    <div className="relative flex min-h-full flex-col justify-end aspect-[4/3] sm:aspect-[16/10]">
                      <Image
                        src={service.image}
                        alt={t(service.alt)}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/5" />
                      <div className="relative p-5 pt-16 sm:p-6 sm:pt-16">
                        <h3 className="text-2xl font-bold text-white mb-2 sm:mb-3">{t(service.title)}</h3>
                        <p className="text-white/90">{t(service.description)}</p>
                        <div className="mt-3 inline-flex items-center gap-2 text-white/90 text-sm font-medium">
                          <span>{t("Mehr erfahren")}</span>
                          <ArrowRight size={16} className="rtl:-scale-x-100 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </PopupLink>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <PopupLink
                popup="faq"
                className="inline-flex items-center justify-center gap-2 px-4 min-[360px]:px-6 sm:px-8 py-4 bg-brand text-white rounded-full font-semibold hover:bg-brand-dark transition-all hover:scale-105 shadow-lg"
              >
                <HelpCircle size={20} />
                {t("Oft gestellte Fragen")}
              </PopupLink>
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-12 md:py-20 bg-brand-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-14"
            >
              <span className="inline-flex items-center gap-2 text-brand font-medium mb-4">
                <Users size={20} />
                <span>{t("Unser Team")}</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                {t("Lernen Sie uns kennen")}
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-gray-600">
                {t("Erfahrene Hebammen mit Herz und Leidenschaft für ihren Beruf.")}
              </p>
            </motion.div>

            <TeamCarousel team={team} />

            {/* Join Team CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <PopupLink
                popup="bewerbung"
                className="inline-flex items-center justify-center gap-2 px-4 min-[360px]:px-6 sm:px-8 py-4 bg-brand text-white rounded-full font-semibold hover:bg-brand-dark transition-all hover:scale-105 shadow-lg"
              >
                <Users size={20} />
                {t("Werde Teil unseres Teams")}
              </PopupLink>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="ueber-uns" className="py-12 md:py-20 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative mx-auto w-full max-w-md lg:max-w-none"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/5] relative">
                    <Image
                      src={PEXELS_IMAGES.about}
                      alt={t("Hebammen am Marienhospital Bonn")}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-soft rounded-full -z-10" />
                <div className="absolute -top-8 -left-8 w-32 h-32 bg-brand/10 rounded-full -z-10" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <span className="inline-flex items-center gap-2 text-brand font-medium">
                  <span>{t("Über uns")}</span>
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
                  {t("Mit Herz und Kompetenz an Ihrer Seite")}
                </h2>
                <UeberUnsText />

                <div className="grid sm:grid-cols-2 gap-6 pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-soft flex items-center justify-center flex-shrink-0">
                      <Clock size={24} className="text-brand" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t("24/7 Erreichbar")}</h3>
                      <p className="text-gray-600 text-sm">{t("Rund um die Uhr für Sie da")}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-soft flex items-center justify-center flex-shrink-0">
                      <Shield size={24} className="text-brand" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t("Geprüfte Qualität")}</h3>
                      <p className="text-gray-600 text-sm">{t("Höchste Standards")}</p>
                    </div>
                  </div>
                </div>

                <PopupLink
                  popup="film"
                  className="inline-flex items-center justify-center gap-2 bg-brand text-white px-4 min-[360px]:px-6 sm:px-8 py-4 rounded-full font-semibold hover:bg-brand-dark transition-all hover:scale-105 shadow-lg mt-4"
                >
                  <Film size={20} />
                  {t("Einblick in unseren Kreißsaal")}
                </PopupLink>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        {googleReviews.length > 0 && (
        <section className="py-12 md:py-20 bg-gradient-to-b from-brand-cream to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 md:mb-14 lg:flex lg:items-end lg:justify-between lg:gap-12"
            >
              <div>
              <span className="inline-flex items-center gap-2 text-brand font-medium mb-4">
                <span>{t("Bewertungen")}</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 lg:mb-0">
                {t("Was Familien sagen")}
              </h2>
              </div>
              <div className="lg:pb-1 lg:text-end">
              <div className="flex items-center gap-2 mb-4 lg:justify-end">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={28} className="text-brand-gold" fill="currentColor" />
                ))}
              </div>
              <p className="text-lg text-gray-600">{overallRating} {t("von 5 Sternen auf Google")} <span className="whitespace-nowrap">({totalReviews} {t("Bewertungen")})</span></p>
              </div>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              {googleReviews.map((review, index) => {
                const isExpanded = expandedReviews.has(index);
                const uebersetzt = review.i18n?.[selectedLanguage];
                const text = uebersetzt?.text ?? tc(review.text);
                const shouldTruncate = text.length > 150;
                const displayText = shouldTruncate && !isExpanded ? text.substring(0, 150).replace(/\s+\S*$/, '') + ' …' : text;

                return (
                  <motion.article
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex w-full flex-col bg-white rounded-3xl p-6 sm:p-8 shadow-lg card-hover"
                  >
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={20} className="text-brand-gold" fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">&ldquo;{displayText}&rdquo;</p>
                    {shouldTruncate && (
                      <button
                        onClick={() => {
                          const newExpanded = new Set(expandedReviews);
                          if (isExpanded) {
                            newExpanded.delete(index);
                          } else {
                            newExpanded.add(index);
                          }
                          setExpandedReviews(newExpanded);
                        }}
                        className="-mt-3 mb-1 inline-flex min-h-11 items-center self-start text-brand font-semibold text-sm hover:text-brand-dark transition-colors"
                      >
                        {isExpanded ? t("Weniger anzeigen") : t("Mehr lesen")}
                      </button>
                    )}
                    <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="font-semibold text-gray-900">{review.name}</p>
                      <p className="whitespace-nowrap text-sm text-gray-500">{uebersetzt?.date ?? tc(review.date)}</p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <a
                href={links.googleBewertungen}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border-2 border-brand text-brand px-4 min-[360px]:px-6 py-3 rounded-full font-semibold hover:bg-brand hover:text-white transition-all"
              >
                <span>{t("Alle Bewertungen auf Google")}</span>
                <ArrowRight size={18} className="rtl:-scale-x-100" />
              </a>
              {/* Hinweis nach § 5b Abs. 3 UWG, ausfuehrlich im Impressum */}
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-600">
                {t("Auswahl von Google. Wir prüfen nicht, ob die Bewertungen von Familien stammen, die wir betreut haben.")}{" "}
                <a href={`${BASE_PATH}/impressum/#bewertungen`} className="underline underline-offset-2 hover:text-brand">
                  {t("Mehr dazu")}
                </a>
              </p>
            </motion.div>
          </div>
        </section>
        )}


        {/* Contact Section */}
        <section id="kontakt" className="py-12 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-14"
            >
              <span className="inline-flex items-center gap-2 text-brand font-medium mb-4">
                <MapPin size={20} />
                <span>{t("Kontakt")}</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                {t("Wir freuen uns auf Sie")}
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-gray-600">
                {t("Haben Sie Fragen oder möchten Sie einen Termin vereinbaren? Kontaktieren Sie uns!")}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <KontaktDaten ebene={3} />

                {/* Social Media */}
                <div className="bg-gradient-to-br from-brand to-brand-dark rounded-3xl p-5 min-[360px]:p-6 sm:p-8 text-white">
                  <h3 className="text-xl font-bold mb-4">{t("Folgen Sie uns")}</h3>
                  <p className="text-white/80 mb-6">
                    {t("Bleiben Sie auf dem Laufenden und folgen Sie uns auf Instagram!")}
                  </p>
                  
                  {instagramPosts.length > 0 && (
                    // Die letzten 5 Beitraege als leicht ueberlappender Faecher:
                    // Hover/Fokus holt ein Bild nach vorn, Klick oeffnet den Beitrag.
                    <div className="mb-7 flex justify-center pt-2 pb-1" dir="ltr">
                      {instagramPosts.slice(0, 5).map((post, i) => (
                        <a
                          key={post.id}
                          href={post.permalink}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ zIndex: 10 - i }}
                          className={`group relative -ml-2 first:ml-0 sm:-ml-5 w-[22%] sm:w-[23%] max-w-[118px] aspect-square shrink-0 overflow-hidden rounded-xl ring-2 ring-white/80 shadow-lg transition-all duration-300 ease-out hover:!z-30 focus-visible:!z-30 hover:-translate-y-2 hover:scale-110 hover:rotate-0 focus-visible:-translate-y-2 focus-visible:scale-110 focus-visible:rotate-0 ${i % 2 ? 'rotate-2' : '-rotate-2'}`}
                          aria-label={t("Beitrag auf Instagram öffnen")}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={asset(post.image)}
                            alt={post.caption ? kurzText(post.caption).slice(0, 120) : "Instagram"}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          {post.timestamp && (
                            <span className="absolute inset-x-0 bottom-0 hidden min-[380px]:block bg-gradient-to-t from-black/70 to-transparent px-1.5 pb-1 pt-4 text-right text-[10px] font-semibold leading-none text-white sm:text-[11px]">
                              {new Date(post.timestamp).toLocaleDateString(dateLocale, { day: 'numeric', month: 'short', timeZone: 'Europe/Berlin' })}
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}

                  <a
                    href={links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-2 sm:gap-3 bg-white/20 backdrop-blur-sm px-4 sm:px-6 py-3 rounded-full hover:bg-white/30 transition-colors"
                  >
                    <Instagram size={24} className="shrink-0" />
                    <span className="min-w-0 text-xs min-[360px]:text-sm sm:text-base font-medium break-words" dir="ltr">@hebammen_<wbr />marienhospital_bonn</span>
                  </a>
                </div>
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl overflow-hidden shadow-2xl min-h-[420px] lg:h-auto"
              >
                <KarteNachKlick />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-brand via-brand to-brand-dark relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                {t("Bereit für den nächsten Schritt?")}
              </h2>
              <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
                {t("Vereinbaren Sie Ihren Termin zur Geburtsanmeldung, melden Sie sich für ein Geburtsplanungsgespräch unter 0228 / 505 2201 oder schicken Sie uns Ihre Fragen per E-Mail.")}
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center pt-4">
                <a
                  href={GEBURTSANMELDUNG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-brand px-5 sm:px-8 py-4 rounded-full font-semibold text-base min-[360px]:text-lg hover:bg-brand-soft transition-all hover:shadow-xl hover:scale-105"
                >
                  <Calendar size={20} />
                  <span>{t("Zur Geburtsanmeldung")}</span>
                </a>
                <a
                  href={`tel:${kontakt.termine.tel}`}
                  className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-5 sm:px-8 py-4 rounded-full font-semibold text-base min-[360px]:text-lg hover:bg-white/10 transition-all"
                >
                  <Phone size={20} />
                  <span>{t("Geburtsplanung")}</span>
                </a>
                <a
                  href={`mailto:${kontakt.email}`}
                  className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-5 sm:px-8 py-4 rounded-full font-semibold text-base min-[360px]:text-lg hover:bg-white/10 transition-all"
                >
                  <Mail size={20} />
                  <span>{t("E-Mail schreiben")}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 md:py-16" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 md:gap-12 mb-10 md:mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-16 h-16 shrink-0">
                  <Image
                    src={LOGO}
                    alt={t("Hebammen am Marienhospital Bonn Logo")}
                    fill
                    className="object-contain"
                    sizes="150px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-lg">Hebammen am Marienhospital</p>
                  <p className="text-gray-400">Sanne, Wald &amp; Partnerinnen</p>
                </div>
              </div>
              <p className="text-gray-400 max-w-md leading-relaxed">
                {t("Die Geburt ist ein individuelles und unvergessliches Erlebnis. Wir begleiten Sie einfühlsam und kompetent auf diesem besonderen Weg.")}
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-2">{t("Navigation")}</h2>
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-start text-gray-400 hover:text-white transition-colors"
                    >
                      {t(link.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-2">{t("Rechtliches")}</h2>
              <ul>
                <li>
                  <a href={`${BASE_PATH}/impressum/`} className="inline-flex min-h-11 items-center text-start text-gray-400 hover:text-white transition-colors">
                    {t("Impressum")}
                  </a>
                </li>
                <li>
                  <a href={`${BASE_PATH}/datenschutz/`} className="inline-flex min-h-11 items-center text-start text-gray-400 hover:text-white transition-colors">
                    {t("Datenschutz")}
                  </a>
                </li>
                <li>
                  <CookieEinstellungen className="inline-flex min-h-11 items-center text-start text-gray-400 hover:text-white transition-colors" />
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-center md:text-start text-gray-400 text-sm">
              © {new Date().getFullYear()} Hebammen am Marienhospital Bonn. {t("Alle Rechte vorbehalten.")}
            </p>
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 text-gray-400 hover:text-white transition-colors"
              aria-label={t("Instagram öffnen")}
            >
              <Instagram size={20} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </footer>

      <Popups />

    </div>
  );
}
