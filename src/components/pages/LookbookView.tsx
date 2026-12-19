"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import { lookbookCopy, lookbookHeroSlides } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { SilkImage } from "@/components/SilkImage";
import { SilkActionButton, SilkCtaLink } from "@/components/SilkFrame";
import { RevealSection } from "@/components/RevealSection";

type PieceId = "suong-mai" | "tram" | "lang";

export function LookbookView() {
  const { lang } = useLanguage();
  const copy = lookbookCopy[lang];
  const lenis = useLenis();
  const [activeSlide, setActiveSlide] = useState(0);
  const [drawerPiece, setDrawerPiece] = useState<PieceId | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % lookbookHeroSlides.length);
    }, 6400);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!drawerPiece) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerPiece(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerPiece]);

  const currentSlide = lookbookHeroSlides[activeSlide];
  const selectedNote = drawerPiece ? copy.notes[drawerPiece] : null;

  return (
    <div>
      {/* 1. Full-Bleed Architectural Silk Hero Slideshow */}
      <section
        aria-label="Bảo Lộc Silk Atelier Showcase"
        className="relative w-full"
      >
        <div className="relative w-full h-[80vh] sm:h-[88vh] min-h-[540px] max-h-[860px] overflow-hidden bg-linen-off-white">
          {lookbookHeroSlides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <SilkImage
                  src={slide.src}
                  alt={slide.alt[lang]}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  containerClassName="w-full h-full"
                  imgClassName={`object-cover object-center ${isActive ? "hero-slide-zoom" : ""}`}
                />
              </div>
            );
          })}

          {/* Editorial Scrim restricted cleanly to bottom area (~42%) so hero silk light breathes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] sm:h-[46%] z-20 bg-gradient-to-t from-ink-charcoal/85 via-ink-charcoal/42 to-transparent"
          />

          {/* Editorial Copy & Minimalist Slide Dots */}
          <div className="absolute inset-x-0 bottom-12 sm:bottom-16 z-30 max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin pb-gutter-sm flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSlide}-${lang}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-start gap-gutter-sm sm:gap-gutter-md"
              >
                <span className="font-label text-label-sm uppercase text-warm-ivory tracking-widest">
                  {currentSlide.copy[lang].eyebrow}
                </span>
                <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-warm-ivory max-w-xl text-balance">
                  {currentSlide.copy[lang].title}
                </h1>
                <SilkActionButton
                  variant="cta"
                  onClick={() => {
                    const target = document.getElementById("collection");
                    if (!target) return;
                    if (lenis) {
                      lenis.scrollTo(target, { offset: -84, duration: 1.0 });
                    } else {
                      target.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="text-warm-ivory font-label text-label-lg uppercase transition-opacity duration-link-hover ease-link-hover hover:opacity-85 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
                >
                  {copy.heroCta}
                </SilkActionButton>
              </motion.div>
            </AnimatePresence>

            {/* Quiet Minimalist Slide Indicators */}
            <div
              role="tablist"
              aria-label="Chọn khung hình"
              className="flex items-center gap-gutter-sm pb-gutter-xs"
            >
              {lookbookHeroSlides.map((slide, idx) => {
                const isSelected = idx === activeSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Khung hình ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`cursor-pointer h-0.5 transition-all duration-300 ${
                      isSelected
                        ? "w-6 bg-warm-ivory"
                        : "w-3 bg-warm-ivory/40 hover:bg-warm-ivory/75"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Gentle Flowing Silk Wave Fill at Bottom */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-11 sm:h-16 z-30 pointer-events-none overflow-hidden"
          >
            <div className="w-[200%] h-full hero-wave-track-back">
              <svg
                viewBox="0 0 2880 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                className="w-full h-full block"
              >
                <path
                  d="M 0 34 C 240 12, 480 52, 720 30 C 960 8, 1200 50, 1440 34 C 1680 12, 1920 52, 2160 30 C 2400 8, 2640 50, 2880 34 L 2880 64 L 0 64 Z"
                  fill="rgba(243, 239, 234, 0.36)"
                />
              </svg>
            </div>
            <div className="absolute inset-0 w-[200%] h-full hero-wave-track-front">
              <svg
                viewBox="0 0 2880 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                className="w-full h-full block"
              >
                <path
                  d="M 0 32 C 180 10, 540 54, 720 32 C 900 10, 1260 54, 1440 32 C 1620 10, 1980 54, 2160 32 C 2340 10, 2700 54, 2880 32 L 2880 64 L 0 64 Z"
                  fill="#F3EFEA"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Philosophy Section (#essence) */}
      <RevealSection
        id="essence"
        className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-lg lg:py-section-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          <div className="lg:col-span-4 flex items-start gap-gutter-xl">
            <div className="flex flex-col items-center gap-gutter-md pt-gutter-xs shrink-0">
              <div className="w-px h-16 bg-warm-sand" aria-hidden="true" />
              <span className="editorial-vertical-mark font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.essenceVerticalMark}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.essenceEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal text-balance">
                {copy.essenceTitle}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 flex flex-col gap-gutter-xl">
            <p className="font-body text-body-lg text-ink-charcoal max-w-prose text-pretty">
              {copy.essenceP1}
            </p>
            <p className="font-body text-body-lg text-charcoal-soft max-w-prose text-pretty">
              {copy.essenceP2}
            </p>
            <div className="pt-gutter-md border-t border-warm-sand flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.essenceMetaLeft}
              </span>
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.essenceMetaRight}
              </span>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 3. Signature Silk Pieces Showcase (#collection) */}
      <RevealSection
        id="collection"
        className="w-full border-t border-warm-sand py-section-lg lg:py-section-xl"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col gap-gutter-md w-full">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.collectionEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
            </div>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal w-full text-balance">
              {copy.collectionTitle}
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <p className="font-body text-body-lg text-charcoal-soft max-w-prose text-pretty">
                {copy.collectionSubtitle}
              </p>
              <SilkCtaLink
                href="/creations"
                variant="cta"
                className="shrink-0 font-label text-label-lg uppercase text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
              >
                {copy.collectionCta}
              </SilkCtaLink>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            {copy.pieces.map((piece) => (
              <article
                key={piece.id}
                className={`lg:col-span-4 flex flex-col gap-gutter-md ${piece.offsetClass}`}
              >
                <button
                  type="button"
                  onClick={() => setDrawerPiece(piece.id)}
                  className="group text-left cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink-charcoal"
                >
                  <SilkImage
                    src={piece.src}
                    alt={piece.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    containerClassName={`w-full ${piece.aspect} bg-linen-off-white`}
                    imgClassName="object-cover transition-opacity duration-image-settle ease-image-settle group-hover:opacity-90"
                  />
                  <div className="pt-gutter-md flex flex-col gap-gutter-xs">
                    <div className="flex items-baseline justify-between gap-gutter-md">
                      <h3 className="font-title text-title-lg text-ink-charcoal">
                        {piece.name}
                      </h3>
                      <span className="font-label text-label-sm text-charcoal-soft tabular-nums">
                        {piece.num}
                      </span>
                    </div>
                    <p className="font-label text-body-md text-charcoal-soft">
                      {piece.type}
                    </p>
                    <span className="font-label text-label-sm uppercase text-charcoal-soft pt-gutter-xs">
                      {piece.specs}
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 4. Mid-Page Atmospheric Interlude */}
      <RevealSection
        id="weaves"
        className="w-full bg-linen-off-white/75 py-section-lg lg:py-section-xl border-t border-warm-sand"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-2xl">
          <SilkImage
            src="/images/lookbook_interlude_water_light.webp"
            alt={copy.interludeAlt}
            fill
            sizes="100vw"
            containerClassName="w-full aspect-[16/9] bg-unbleached-silk"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-baseline">
            <div className="lg:col-span-3">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.interludeEyebrow}
              </span>
            </div>
            <div className="lg:col-span-9">
              <p className="font-headline text-headline-md text-ink-charcoal w-full text-pretty">
                {copy.interludeQuote}
              </p>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 5. Closing Innovation & Silk Quality Showcase (4 Pillars) */}
      <RevealSection
        ariaLabel="Đổi mới và chất lượng lụa Tịnh Lụa"
        className="w-full py-section-lg lg:py-section-xl border-t border-warm-sand"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-md w-full">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.framesEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.framesPlates}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal max-w-3xl text-balance">
                {copy.framesTitle}
              </h2>
              <SilkCtaLink
                href="/craftsmanship"
                variant="cta"
                className="self-start sm:self-auto shrink-0 font-label text-label-lg uppercase text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
              >
                {copy.framesCta}
              </SilkCtaLink>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-start">
            {copy.pillars.map((pillar) => (
              <Link
                key={pillar.src}
                href="/craftsmanship"
                className="group flex flex-col gap-gutter-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink-charcoal"
              >
                <SilkImage
                  src={pillar.src}
                  alt={pillar.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  containerClassName="w-full aspect-[3/4] bg-linen-off-white"
                  imgClassName="object-cover transition-opacity duration-image-settle ease-image-settle group-hover:opacity-90"
                />
                <span className="pt-gutter-xs font-title text-body-lg text-ink-charcoal group-hover:opacity-75 transition-opacity duration-link-hover ease-link-hover">
                  {pillar.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Quiet Editorial Piece Drawer */}
      <AnimatePresence>
        {drawerPiece && selectedNote && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setDrawerPiece(null)}
              className="fixed inset-0 bg-ink-charcoal/40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="relative z-10 w-full max-w-lg bg-unbleached-silk text-ink-charcoal min-h-screen p-gutter-xl lg:p-gutter-2xl flex flex-col justify-between border-l border-warm-sand overflow-y-auto"
            >
              <div className="flex flex-col gap-gutter-xl">
                <div className="flex items-center justify-between border-b border-warm-sand pb-gutter-md">
                  <span className="font-label text-label-sm uppercase text-stone-gray">
                    {selectedNote.eyebrow}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerPiece(null)}
                    aria-label="Đóng"
                    className="inline-flex items-center justify-center w-10 h-10 text-ink-charcoal border border-warm-sand rounded-none transition-opacity duration-link-hover ease-link-hover hover:opacity-65 cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.35} aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-col gap-gutter-md">
                  <h3
                    id="drawer-title"
                    className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal"
                  >
                    {selectedNote.title}
                  </h3>
                  <p className="font-label text-label-sm uppercase text-stone-gray">
                    {selectedNote.specs}
                  </p>
                  <p className="font-body text-body-lg text-ink-charcoal text-pretty pt-gutter-sm">
                    {selectedNote.body}
                  </p>
                </div>
              </div>

              <div className="pt-gutter-xl border-t border-warm-sand flex flex-col items-start gap-gutter-md">
                <span className="font-label text-body-md text-stone-gray">
                  {copy.drawerFooter}
                </span>
                <SilkCtaLink
                  href="/silk-house#dat-lich"
                  variant="cta"
                  className="font-label text-label-lg uppercase text-ink-charcoal"
                >
                  {copy.drawerCta}
                </SilkCtaLink>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
