"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { craftsmanshipCopy, craftsmanshipStorySlides } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { SilkImage } from "@/components/SilkImage";
import { SilkCtaLink } from "@/components/SilkFrame";
import { RevealSection } from "@/components/RevealSection";

export function CraftsmanshipView() {
  const { lang } = useLanguage();
  const copy = craftsmanshipCopy[lang];
  const [activeIndex, setActiveIndex] = useState(0);

  const currentSlide = craftsmanshipStorySlides[activeIndex];
  const currentCopy = currentSlide.copy[lang];

  return (
    <div>
      {/* BAND 1 (MAIN HERO): FULL-WIDTH TALL 4-SLIDE 2D ARTISTIC STORY */}
      <section
        id="cau-chuyen"
        aria-label="Câu chuyện kỹ nghệ Tịnh Lụa"
        className="w-full pb-section-lg"
      >
        {/* Full-Width Tall 2D Illustration Stage */}
        <div className="relative w-full h-[440px] sm:h-[580px] lg:h-[700px] overflow-hidden bg-linen-off-white border-b border-warm-sand">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0.15 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.15 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              <SilkImage
                src={currentSlide.img}
                alt={currentCopy.alt}
                fill
                priority={activeIndex === 0}
                sizes="100vw"
                containerClassName="w-full h-full"
                imgClassName="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Bottom-Right Minimalist Slide Indicator Bars */}
          <div
            className="absolute bottom-gutter-lg right-page-margin-mobile lg:right-page-margin flex items-center gap-gutter-sm z-10"
            role="group"
            aria-label="Chapter slides"
          >
            {craftsmanshipStorySlides.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Chương ${slide.id}`}
                  aria-pressed={isSelected}
                  className={`cursor-pointer h-1 transition-all duration-300 ${
                    isSelected
                      ? "w-6 bg-ink-charcoal"
                      : "w-3 bg-ink-charcoal/30 hover:bg-ink-charcoal/60"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Flowing Silk Ribbon + 4 Chapter Tabs + Vertical Title Left of Story Narrative */}
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin pt-gutter-xl flex flex-col gap-gutter-lg">
          {/* Continuous Soft Silk Ribbon SVG with Active Node Dot */}
          <div className="hidden sm:block relative w-full h-10" aria-hidden="true">
            <svg
              viewBox="0 0 1200 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M 40 20 C 190 4, 290 36, 420 20 C 550 4, 650 36, 780 20 C 910 4, 1020 36, 1160 20"
                stroke="#DCD5CB"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 40 20 C 190 4, 290 36, 420 20 C 550 4, 650 36, 780 20 C 910 4, 1020 36, 1160 20"
                stroke="#1E1D1B"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray="1160"
                strokeDashoffset={currentSlide.offset}
                className="silk-ribbon-progress"
              />
              <circle
                cx={currentSlide.dotX}
                cy={currentSlide.dotY}
                r="4.5"
                fill="#1E1D1B"
                style={{
                  transition:
                    "cx 600ms cubic-bezier(0.22, 1, 0.36, 1), cy 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </svg>
          </div>

          {/* 4 Chapter Selectors with Gliding Active Hairline */}
          <div
            role="tablist"
            aria-label="Bốn chương câu chuyện kỹ nghệ"
            className="relative grid grid-cols-2 lg:grid-cols-4 gap-gutter-md border-b border-warm-sand"
          >
            {craftsmanshipStorySlides.map((slide, idx) => {
              const active = idx === activeIndex;
              const slideCopy = slide.copy[lang];
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className="relative group pb-gutter-md text-left flex flex-col gap-gutter-xs transition-opacity duration-link-hover ease-link-hover hover:opacity-75 cursor-pointer"
                >
                  <span
                    className={`font-label text-label-sm uppercase tabular-nums tracking-widest ${
                      active ? "text-ink-charcoal" : "text-charcoal-soft"
                    }`}
                  >
                    {slide.tabPrefix}
                  </span>
                  <span
                    className={`font-title text-title-lg ${
                      active ? "text-ink-charcoal" : "text-charcoal-soft"
                    }`}
                  >
                    {slideCopy.tabTitle}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="story-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-ink-charcoal"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Vertical Title + B'Lao Seal on Left + Chapter Narrative on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-stretch pt-gutter-md">
            <div className="lg:col-span-4 flex items-start justify-between lg:justify-start gap-gutter-xl">
              <div className="flex flex-col items-center gap-gutter-md pt-gutter-xs shrink-0">
                <div className="w-px h-20 bg-warm-sand" aria-hidden="true" />
                <div className="flex flex-col items-center gap-gutter-xs text-center">
                  <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                    B’LAO
                  </span>
                  <span className="font-label text-label-sm uppercase text-charcoal-soft tabular-nums">
                    850M
                  </span>
                </div>
                <div className="mt-gutter-sm w-10 h-10 border border-ink-charcoal flex items-center justify-center">
                  <span className="font-label text-label-sm text-ink-charcoal tabular-nums">
                    1960
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start gap-gutter-md pt-gutter-xs">
                <h1 className="vertical-title-stack font-display text-display-xl-mobile lg:text-display-xl text-ink-charcoal leading-tight">
                  {copy.heroTitleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>
                <div className="pt-gutter-sm border-t border-warm-sand">
                  <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                    {copy.heroSubmark}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-center gap-gutter-md pt-gutter-xs">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentSlide.id}-${lang}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-md">
                    <span className="font-label text-label-sm uppercase tracking-widest text-charcoal-soft">
                      {currentCopy.badge}
                    </span>
                    <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
                  </div>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal w-full pt-gutter-xs">
                    {currentCopy.title}
                  </h2>
                  <p className="font-body text-body-lg text-charcoal-soft w-full">
                    {currentCopy.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: SIGNATURE ALCHEMY — LUXURY EDITORIAL LAYOUT */}
      <RevealSection className="w-full border-t border-warm-sand py-section-lg lg:py-section-xl">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
            <div className="lg:col-span-6">
              <SilkImage
                src="/images/craftsmanship_craft_lux_spring_silk.webp"
                alt={copy.alchemyLeftAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                containerClassName="w-full aspect-[3/4] bg-linen-off-white"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <span className="font-label text-label-sm uppercase tracking-widest text-charcoal-soft">
                {copy.alchemyEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal text-balance">
                {copy.alchemyTitle}
              </h2>
              <p className="font-body text-body-lg text-charcoal-soft max-w-prose">
                {copy.alchemyDesc}
              </p>

              <SilkImage
                src="/images/craftsmanship_craft_lux_tea_silk.webp"
                alt={copy.alchemyRightAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                containerClassName="w-full aspect-[4/3] bg-linen-off-white mt-gutter-sm"
              />

              <div className="w-full pt-gutter-md border-t border-warm-sand grid grid-cols-2 gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-lg text-ink-charcoal">
                    {copy.alchemyS1Title}
                  </span>
                  <span className="font-label text-label-sm uppercase text-charcoal-soft">
                    {copy.alchemyS1Desc}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-lg text-ink-charcoal">
                    {copy.alchemyS2Title}
                  </span>
                  <span className="font-label text-label-sm uppercase text-charcoal-soft">
                    {copy.alchemyS2Desc}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* BAND 3: EVOLVING IDENTITY — VISUAL-FIRST GALLERY (3 ROWS x 2 COLUMNS) */}
      <RevealSection className="w-full border-t border-warm-sand py-section-lg lg:py-section-xl">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="flex flex-col gap-gutter-md mb-gutter-xl w-full">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-widest text-charcoal-soft">
                {copy.compareEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
            </div>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal w-full text-balance">
              {copy.compareTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-gutter-xl gap-y-gutter-2xl">
            {copy.cards.map((card) => (
              <figure key={card.src} className="flex flex-col gap-gutter-md">
                <SilkImage
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  containerClassName="w-full aspect-[4/3] bg-linen-off-white"
                />
                <div className="pt-gutter-sm border-t border-warm-sand flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-ink-charcoal">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-lg text-charcoal-soft">
                    {card.desc}
                  </p>
                </div>
              </figure>
            ))}
          </div>

          <div className="pt-gutter-xl flex flex-wrap items-center gap-gutter-lg">
            <SilkCtaLink
              href="/silk-art"
              variant="cta"
              className="font-label text-label-lg uppercase text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
            >
              {copy.compareCta1}
            </SilkCtaLink>
            <SilkCtaLink
              href="/heritage"
              variant="cta"
              className="font-label text-label-lg uppercase text-charcoal-soft transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
            >
              {copy.compareCta2}
            </SilkCtaLink>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
