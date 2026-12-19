"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { creationsCopy, creationsItems } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { SilkImage } from "@/components/SilkImage";
import { SilkActionButton, SilkCtaLink } from "@/components/SilkFrame";
import { RevealSection } from "@/components/RevealSection";

type WeightFilter = "all" | "light" | "mid" | "heavy";

export function CreationsView() {
  const { lang } = useLanguage();
  const copy = creationsCopy[lang];
  const [weightFilter, setWeightFilter] = useState<WeightFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return creationsItems.filter((item) => {
      if (weightFilter !== "all" && item.weightBand !== weightFilter) {
        return false;
      }
      if (!q) return true;
      const c = item.content[lang];
      const haystack = [
        item.id,
        item.markets.join(" "),
        c.eyebrow,
        c.title,
        c.subtitle,
        c.desc,
        c.spec1,
        c.spec2,
        c.spec3,
        c.spec4,
        c.marketTitle,
        c.marketDesc,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [lang, weightFilter, searchQuery]);

  const filterButtons: { id: WeightFilter; label: string }[] = [
    { id: "all", label: copy.filterAll },
    { id: "light", label: copy.filterLight },
    { id: "mid", label: copy.filterMid },
    { id: "heavy", label: copy.filterHeavy },
  ];

  return (
    <div>
      {/* 1. Editorial Opening Spread with Chop Seal + Subtle Hairline Filters */}
      <section
        aria-label="Tạo Tác Lụa Bảo Lộc"
        className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin pt-section-sm lg:pt-section-lg pb-section-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-stretch">
          {/* Left: Vertical Title Spread + B'Lao 850M 1960 Chop Seal */}
          <div className="lg:col-span-5 flex items-start justify-between lg:justify-start gap-gutter-xl">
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

            <div className="min-w-0 flex flex-col items-start gap-gutter-md pt-gutter-xs">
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

          {/* Right: Eyebrow with Hairline + Poetic Lead */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-gutter-md pt-gutter-xs">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.heroEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal w-full pt-gutter-xs">
              {copy.heroLead}
            </h2>
            <p className="font-body text-body-lg text-charcoal-soft w-full">
              {copy.heroDesc}
            </p>
          </div>
        </div>

        {/* Hairline Weight Filter & Live Search */}
        <div className="mt-gutter-2xl pt-gutter-lg border-t border-warm-sand flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm"
            role="group"
            aria-label={copy.filterLabel}
          >
            {filterButtons.map((btn) => {
              const active = weightFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setWeightFilter(btn.id)}
                  aria-pressed={active}
                  className={`cursor-pointer px-3.5 py-1.5 border font-label text-label-sm uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-ink-charcoal text-unbleached-silk border-ink-charcoal"
                      : "bg-transparent text-charcoal-soft border-warm-sand hover:border-ink-charcoal hover:text-ink-charcoal"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-charcoal-soft absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full pl-6 pr-7 py-1.5 bg-transparent border-0 border-b border-warm-sand font-body text-body-md text-ink-charcoal placeholder:text-stone-gray focus:outline-none focus:border-ink-charcoal rounded-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-gray hover:text-ink-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Creations Editorial Dossiers */}
      {filteredItems.length === 0 ? (
        <section className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-xl border-t border-warm-sand text-center flex flex-col items-center gap-gutter-lg">
          <p className="font-headline text-headline-md text-charcoal-soft">
            {copy.noResults}
          </p>
          <SilkActionButton
            variant="solid"
            onClick={() => {
              setWeightFilter("all");
              setSearchQuery("");
            }}
            className="font-label text-label-lg uppercase"
          >
            {copy.resetFilter}
          </SilkActionButton>
        </section>
      ) : (
        filteredItems.map((item, idx) => {
          const c = item.content[lang];
          const isTinted = idx % 2 === 0;
          const isReversed = idx % 2 === 1;
          const secondLabel =
            c.spec2LabelKey === "size" ? copy.specSize : copy.specWidth;

          return (
            <section
              key={item.id}
              id={item.id}
              className={`w-full border-t border-warm-sand py-section-lg lg:py-section-xl ${
                isTinted ? "bg-linen-off-white/75" : ""
              }`}
            >
              <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
                {/* 3-Image Staggered Editorial Gallery */}
                <div
                  className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start ${
                    isReversed ? "order-1 lg:order-2" : ""
                  }`}
                >
                  <figure className="sm:col-span-7 flex flex-col gap-gutter-sm">
                    <SilkImage
                      src={item.images[0].src}
                      alt={item.images[0].alt[lang]}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 640px) 100vw, 40vw"
                      containerClassName={`w-full aspect-[3/4] ${
                        isTinted ? "bg-unbleached-silk" : "bg-linen-off-white"
                      }`}
                    />
                    <figcaption className="font-label text-label-sm uppercase text-charcoal-soft pt-gutter-xs border-t border-warm-sand">
                      {c.cap1}
                    </figcaption>
                  </figure>

                  <div className="sm:col-span-5 sm:pt-gutter-2xl flex flex-col gap-gutter-lg">
                    <figure className="flex flex-col gap-gutter-sm">
                      <SilkImage
                        src={item.images[1].src}
                        alt={item.images[1].alt[lang]}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        containerClassName={`w-full aspect-[3/4] ${
                          isTinted ? "bg-unbleached-silk" : "bg-linen-off-white"
                        }`}
                      />
                      <figcaption className="font-label text-label-sm uppercase text-charcoal-soft pt-gutter-xs border-t border-warm-sand">
                        {c.cap2}
                      </figcaption>
                    </figure>

                    <figure className="flex flex-col gap-gutter-sm">
                      <SilkImage
                        src={item.images[2].src}
                        alt={item.images[2].alt[lang]}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        containerClassName={`w-full aspect-[4/3] ${
                          isTinted ? "bg-unbleached-silk" : "bg-linen-off-white"
                        }`}
                      />
                      <figcaption className="font-label text-label-sm uppercase text-charcoal-soft pt-gutter-xs border-t border-warm-sand">
                        {c.cap3}
                      </figcaption>
                    </figure>
                  </div>
                </div>

                {/* Editorial Monograph, 2x2 Hairline Specs & Market Presence */}
                <div
                  className={`lg:col-span-5 flex flex-col gap-gutter-2xl lg:pt-gutter-md ${
                    isReversed ? "order-2 lg:order-1" : ""
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center gap-gutter-md">
                      <span className="font-label text-label-sm uppercase text-charcoal-soft tabular-nums tracking-widest">
                        {c.eyebrow}
                      </span>
                      <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal">
                        {c.title}
                      </h2>
                      <p className="font-title italic text-title-lg text-charcoal-soft">
                        {c.subtitle}
                      </p>
                    </div>
                    <p className="font-body text-body-lg text-charcoal-soft text-pretty pt-gutter-xs">
                      {c.desc}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg">
                    <div className="border-t border-warm-sand pt-gutter-sm flex flex-col gap-gutter-xs">
                      <dt className="font-label text-label-sm uppercase text-charcoal-soft">
                        {copy.specWeight}
                      </dt>
                      <dd className="font-title text-title-lg text-ink-charcoal tabular-nums">
                        {c.spec1}
                      </dd>
                    </div>
                    <div className="border-t border-warm-sand pt-gutter-sm flex flex-col gap-gutter-xs">
                      <dt className="font-label text-label-sm uppercase text-charcoal-soft">
                        {secondLabel}
                      </dt>
                      <dd className="font-title text-title-lg text-ink-charcoal tabular-nums">
                        {c.spec2}
                      </dd>
                    </div>
                    <div className="border-t border-warm-sand pt-gutter-sm flex flex-col gap-gutter-xs">
                      <dt className="font-label text-label-sm uppercase text-charcoal-soft">
                        {copy.specCraft}
                      </dt>
                      <dd className="font-label text-body-md text-ink-charcoal">
                        {c.spec3}
                      </dd>
                    </div>
                    <div className="border-t border-warm-sand pt-gutter-sm flex flex-col gap-gutter-xs">
                      <dt className="font-label text-label-sm uppercase text-charcoal-soft">
                        {copy.specTone}
                      </dt>
                      <dd className="font-label text-body-md text-ink-charcoal">
                        {c.spec4}
                      </dd>
                    </div>
                  </dl>

                  <div className="border-t border-ink-charcoal pt-gutter-md flex flex-col gap-gutter-xs">
                    <div className="flex items-baseline justify-between gap-gutter-md flex-wrap">
                      <span className="font-label text-label-sm uppercase text-charcoal-soft">
                        {copy.marketLabel}
                      </span>
                      <span className="font-label text-label-lg uppercase text-ink-charcoal tracking-widest">
                        {c.marketTitle}
                      </span>
                    </div>
                    <p className="font-body italic text-body-lg text-charcoal-soft text-pretty pt-gutter-xs">
                      {c.marketDesc}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          );
        })
      )}

      {/* 3. Closing Archive Invitation */}
      <RevealSection className="w-full border-t border-warm-sand py-section-lg lg:py-section-xl">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-md items-start">
            <div className="flex items-center gap-gutter-md w-full">
              <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.inviteEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
            </div>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal w-full text-balance">
              {copy.inviteTitle}
            </h2>
            <p className="font-body text-body-lg text-charcoal-soft w-full text-pretty">
              {copy.inviteDesc}
            </p>
            <div className="pt-gutter-xs">
              <SilkCtaLink
                href="/silk-house#dat-lich"
                variant="solid"
                className="font-label text-label-lg uppercase rounded-none"
              >
                {copy.inviteCta}
              </SilkCtaLink>
            </div>
          </div>

          <figure className="flex flex-col gap-gutter-sm">
            <SilkImage
              src="/images/creations_creation_archive_invitation.webp"
              alt={copy.inviteAlt}
              fill
              sizes="100vw"
              containerClassName="w-full aspect-[16/9] bg-linen-off-white"
            />
            <figcaption className="pt-gutter-xs border-t border-warm-sand flex flex-wrap items-baseline justify-between gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.inviteCaption}
              </span>
              <span className="font-label text-label-sm uppercase text-charcoal-soft tabular-nums">
                24 TRẦN PHÚ · BẢO LỘC
              </span>
            </figcaption>
          </figure>
        </div>
      </RevealSection>
    </div>
  );
}
