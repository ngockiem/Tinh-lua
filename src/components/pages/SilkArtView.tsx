"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { silkArtCopy } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { SilkImage } from "@/components/SilkImage";
import { SilkActionButton, SilkCtaLink } from "@/components/SilkFrame";
import { RevealSection } from "@/components/RevealSection";

type WeaveWeightId = "18" | "22" | "24";

export function SilkArtView() {
  const { lang } = useLanguage();
  const copy = silkArtCopy[lang];
  const lenis = useLenis();
  const [selectedWeave, setSelectedWeave] = useState<WeaveWeightId>("18");
  const activeSpecimen = copy.weavesData[selectedWeave];

  return (
    <div>
      {/* Band 1: Floating Editorial Silk Collage */}
      <section
        aria-label="Silk Art Collage"
        className="w-full pt-section-sm lg:pt-section-lg pb-gutter-2xl"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-section-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Floating Pair */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-gutter-2xl items-start">
              <SilkImage
                src="/images/silk_art_art_collage_sheer_mist.webp"
                alt="Khăn lụa mỏng Bảo Lộc đón ánh nắng sương sớm cao nguyên"
                fill
                sizes="192px"
                containerClassName="w-48 aspect-[3/4] bg-linen-off-white"
              />
              <SilkImage
                src="/images/silk_art_art_collage_botanical_vat.webp"
                alt="Con tơ Bảo Lộc ươm mộc bên lá trà xanh và vỏ cây rừng"
                fill
                sizes="176px"
                containerClassName="w-44 self-end aspect-[3/4] bg-linen-off-white"
              />
            </div>

            {/* Center Hero Portrait with Overlapping Detail Plate */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md">
                <SilkImage
                  src="/images/silk_art_art_collage_center.webp"
                  alt="Chân dung nghệ thuật với trang phục lụa tơ tằm Bảo Lộc trong không gian đá tự nhiên"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 448px"
                  containerClassName="w-full aspect-[3/4] bg-linen-off-white"
                />
                <div className="hidden md:block absolute -top-8 -right-12 w-36 border border-warm-sand z-10">
                  <SilkImage
                    src="/images/silk_art_art_collage_drape_detail.webp"
                    alt="Cận cảnh nếp rủ mềm mại của lụa tơ tằm Bảo Lộc không tẩy trắng"
                    fill
                    priority
                    sizes="144px"
                    containerClassName="w-full aspect-[3/4] bg-linen-off-white"
                  />
                </div>
              </div>
            </div>

            {/* Right Floating Pair */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-gutter-xl items-end">
              <SilkImage
                src="/images/silk_art_art_collage_hand_loom_shuttle.webp"
                alt="Con thoi gỗ và hàng sợi tơ dọc trên khung cửi Bảo Lộc"
                fill
                sizes="176px"
                containerClassName="w-44 self-start aspect-[3/4] bg-linen-off-white"
              />
              <SilkImage
                src="/images/silk_art_art_collage_layered_bolts.webp"
                alt="Những xấp lụa mộc và lụa nhuộm trà Bảo Lộc xếp lớp tự nhiên"
                fill
                sizes="208px"
                containerClassName="w-52 aspect-[3/4] bg-linen-off-white"
              />
            </div>

            {/* Mobile supplemental floating pair so mobile keeps rich texture without horizontal overflow */}
            <div className="grid grid-cols-2 gap-gutter-md lg:hidden">
              <SilkImage
                src="/images/silk_art_art_collage_hand_loom_shuttle.webp"
                alt="Con thoi gỗ và hàng sợi tơ dọc trên khung cửi Bảo Lộc"
                fill
                sizes="50vw"
                containerClassName="w-full aspect-[3/4] bg-linen-off-white"
              />
              <SilkImage
                src="/images/silk_art_art_collage_layered_bolts.webp"
                alt="Những xấp lụa mộc và lụa nhuộm trà Bảo Lộc xếp lớp tự nhiên"
                fill
                sizes="50vw"
                containerClassName="w-full aspect-[3/4] bg-linen-off-white"
              />
            </div>
          </div>

          {/* Centered Thesis */}
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal text-balance">
              {copy.collageTitle}
            </h1>
            <p className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest text-pretty">
              {copy.collageSubtitle}
            </p>
          </div>

          {/* 3-Pillar Hairline Takeaway Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-warm-sand">
            {copy.pillars.map((pillar, idx) => (
              <div
                key={pillar.label}
                className={`flex flex-col gap-gutter-xs ${
                  idx > 0 ? "md:border-l md:border-warm-sand md:pl-gutter-lg" : ""
                }`}
              >
                <span className="font-label text-label-sm uppercase text-charcoal-soft">
                  {pillar.label}
                </span>
                <p className="font-label text-body-md text-ink-charcoal text-pretty">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Edge Provenance Row */}
          <div className="pt-gutter-lg border-t border-warm-sand flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-charcoal-soft">
              {copy.collageLoc}
            </span>
            <span className="font-label text-label-sm uppercase text-charcoal-soft tabular-nums">
              {copy.collageSince}
            </span>
          </div>
        </div>
      </section>

      {/* Band 2: Full-Bleed Smooth Fixed Background Showcase */}
      <section
        className="smooth-fixed-band relative w-full py-section-xl border-y border-warm-sand"
        style={{ backgroundImage: "url('/images/lookbook_interlude_water_light.webp')" }}
      >
        <div className="absolute inset-0 bg-ink-charcoal/45" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-sm flex flex-col items-center text-center gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-warm-ivory text-balance">
            {copy.fixed1Title}
          </h2>
          <p className="font-label text-body-md text-warm-ivory/90 max-w-prose text-pretty">
            {copy.fixed1Desc}
          </p>
          <SilkActionButton
            variant="outline"
            onClick={() => {
              const target = document.getElementById("philosophy");
              if (!target) return;
              if (lenis) {
                lenis.scrollTo(target, { offset: -84, duration: 1.0 });
              } else {
                target.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="mt-gutter-xs font-label text-label-lg uppercase text-warm-ivory rounded-none"
          >
            {copy.fixed1Cta}
          </SilkActionButton>
        </div>
      </section>

      {/* Band 3: Editorial Silk Technique & Paired Studio Plates */}
      <RevealSection id="philosophy" className="w-full py-section-lg lg:py-section-xl">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg items-start">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal text-balance">
                  {copy.philTitle}
                </h2>
                <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                  {copy.philSubtitle}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-md pt-gutter-xs">
                <p className="font-label text-body-md text-ink-charcoal max-w-prose text-pretty">
                  {copy.philP1}
                </p>
                <p className="font-label text-body-md text-charcoal-soft max-w-prose text-pretty">
                  {copy.philP2}
                </p>
              </div>

              <div className="w-full border-t border-warm-sand pt-gutter-md grid grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-charcoal-soft">
                    {copy.philSpec1Label}
                  </span>
                  <span className="font-label text-body-md text-ink-charcoal">
                    {copy.philSpec1Val}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs border-l border-warm-sand pl-gutter-md">
                  <span className="font-label text-label-sm uppercase text-charcoal-soft">
                    {copy.philSpec2Label}
                  </span>
                  <span className="font-label text-body-md text-ink-charcoal">
                    {copy.philSpec2Val}
                  </span>
                </div>
              </div>

              <div className="pt-gutter-sm">
                <SilkCtaLink
                  href="/heritage"
                  variant="cta"
                  className="font-label text-label-lg uppercase text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
                >
                  {copy.philCta}
                </SilkCtaLink>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-gutter-lg items-start">
              <div className="flex flex-col gap-gutter-md">
                <SilkImage
                  src="/images/silk_art_art_plate_12_18_momme.webp"
                  alt={copy.philCaption1}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  containerClassName="w-full aspect-[3/4] bg-linen-off-white"
                />
                <p className="font-body italic text-body-md text-charcoal-soft text-pretty">
                  {copy.philCaption1}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-md lg:mt-gutter-2xl">
                <SilkImage
                  src="/images/silk_art_art_plate_22_momme.webp"
                  alt={copy.philCaption2}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  containerClassName="w-full aspect-[3/4] bg-linen-off-white"
                />
                <p className="font-body italic text-body-md text-charcoal-soft text-pretty">
                  {copy.philCaption2}
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Band 4: Second Smooth Fixed Background Band (Washed Silk Canvas) */}
      <section
        className="smooth-fixed-band relative w-full py-section-lg lg:py-section-xl border-t border-warm-sand"
        style={{ backgroundImage: "url('/images/lookbook_lookbook_lux_03_botanical.webp')" }}
      >
        <div className="absolute inset-0 bg-unbleached-silk/82" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            {/* Left Column: Sculptural Momme Specimen */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-2xl items-start">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                  {copy.studiesEyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal text-balance">
                  {copy.studiesTitle}
                </h2>
              </div>

              {/* Horizontal Typographic Weight Selector (18 / 22 / 24 Momme) */}
              <div
                role="tablist"
                aria-label={copy.studiesTitle}
                className="relative w-full grid grid-cols-3 gap-gutter-lg border-b border-warm-sand"
              >
                {copy.tabs.map((tab) => {
                  const active = tab.id === selectedWeave;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedWeave(tab.id)}
                      className="relative group pb-gutter-md text-left flex flex-col gap-gutter-xs transition-opacity duration-link-hover ease-link-hover hover:opacity-75 cursor-pointer"
                    >
                      <span
                        className={`font-display text-headline-lg-mobile lg:text-headline-lg tabular-nums leading-none ${
                          active ? "text-ink-charcoal" : "text-charcoal-soft"
                        }`}
                      >
                        {tab.num}
                        <span className="font-label text-label-sm uppercase ml-1 tracking-widest">
                          M
                        </span>
                      </span>
                      <span
                        className={`font-label text-label-sm uppercase tracking-wider ${
                          active ? "text-ink-charcoal" : "text-charcoal-soft"
                        }`}
                      >
                        {tab.label}
                      </span>
                      {active && (
                        <motion.span
                          layoutId="weave-tab-indicator"
                          className="absolute inset-x-0 bottom-0 h-px bg-ink-charcoal"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Specimen Narrative */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedWeave}-${lang}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="flex flex-col gap-gutter-lg max-w-prose"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-ink-charcoal">
                      {activeSpecimen.title}
                    </h3>
                    <p className="font-body text-body-lg text-charcoal-soft text-pretty leading-relaxed">
                      {activeSpecimen.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-gutter-2xl gap-y-gutter-sm pt-gutter-xs">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                        {copy.meta1Label}
                      </span>
                      <span className="font-label text-body-md text-ink-charcoal">
                        {activeSpecimen.drape}
                      </span>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                        {copy.meta2Label}
                      </span>
                      <span className="font-label text-body-md text-ink-charcoal">
                        {activeSpecimen.use}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-gutter-xs">
                <SilkCtaLink
                  href="/creations"
                  variant="cta"
                  className="font-label text-label-lg uppercase text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
                >
                  {copy.studiesCta}
                </SilkCtaLink>
              </div>
            </div>

            {/* Right Column: Clean Borderless Editorial Portrait */}
            <div className="lg:col-span-5 lg:col-start-8">
              <SilkImage
                src="/images/silk_art_art_silk_drape_study.webp"
                alt="Dáng lụa tơ tằm Bảo Lộc nguyên bản rủ mềm trong ánh sáng tự nhiên"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                containerClassName="w-full aspect-[3/4] bg-linen-off-white"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
