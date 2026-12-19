"use client";

import { heritageCopy } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { SilkImage } from "@/components/SilkImage";
import { SilkCtaLink } from "@/components/SilkFrame";
import { RevealSection } from "@/components/RevealSection";

export function HeritageView() {
  const { lang } = useLanguage();
  const copy = heritageCopy[lang];

  return (
    <div>
      {/* 1. Editorial Title Spread & 3 Chronicle Plates */}
      <section
        aria-label="Heritage Opening"
        className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin pt-section-sm lg:pt-section-lg pb-section-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-stretch pb-gutter-2xl mb-gutter-2xl border-b border-warm-sand">
          {/* Left: Vertical Short Title & Heritage Chop Seal */}
          <div className="lg:col-span-5 flex items-start justify-between lg:justify-start gap-gutter-xl">
            <div className="flex flex-col items-center gap-gutter-md pt-gutter-xs shrink-0">
              <div className="w-px h-20 bg-warm-sand" aria-hidden="true" />
              <div className="flex flex-col items-center gap-gutter-xs text-center">
                <span className="font-label text-label-sm uppercase text-stone-gray tracking-widest">
                  B’LAO
                </span>
                <span className="font-label text-label-sm uppercase text-stone-gray tabular-nums">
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
                <span className="font-label text-label-sm uppercase text-stone-gray tracking-widest">
                  {copy.heroSubmark}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Chronicle Eyebrow & Poetic Lead */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-gutter-md pt-gutter-xs">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.heroEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
            </div>
            <p className="font-headline text-headline-md text-ink-charcoal max-w-prose text-pretty pt-gutter-xs">
              {copy.heroLead}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl lg:gap-gutter-2xl items-start">
          {copy.stories.map((story, idx) => (
            <article key={story.meta} className="flex flex-col gap-gutter-md">
              <SilkImage
                src={story.src}
                alt={story.alt}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 33vw"
                containerClassName="w-full aspect-[3/4] bg-linen-off-white"
              />
              <div className="pt-gutter-sm border-t border-warm-sand flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-charcoal-soft tabular-nums">
                  {story.meta}
                </span>
                <h2 className="font-title text-title-lg text-ink-charcoal text-balance">
                  {story.title}
                </h2>
                <p className="font-label text-body-md text-charcoal-soft text-pretty">
                  {story.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Section I: Origin & Living Sericin */}
      <RevealSection
        id="origin"
        className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-lg lg:py-section-xl border-t border-warm-sand"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          <div className="lg:col-span-4 flex items-start gap-gutter-xl">
            <div className="flex flex-col items-center gap-gutter-md pt-gutter-xs shrink-0">
              <div className="w-px h-16 bg-warm-sand" aria-hidden="true" />
              <span className="editorial-vertical-mark font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.verticalOriginMark}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.originEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal text-balance">
                {copy.originTitle}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 flex flex-col gap-gutter-xl">
            <p className="font-body text-body-lg text-ink-charcoal max-w-prose text-pretty">
              {copy.originP1}
            </p>
            <p className="font-body text-body-lg text-charcoal-soft max-w-prose text-pretty">
              {copy.originP2}
            </p>
            <div className="pt-gutter-lg border-t border-warm-sand grid grid-cols-3 gap-gutter-lg">
              {copy.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-ink-charcoal tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-label text-label-sm uppercase text-charcoal-soft">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 3. Section II: What Makes Bảo Lộc Heritage Silk Distinct */}
      <RevealSection
        id="craftsmanship"
        className="w-full bg-linen-off-white/75 border-t border-warm-sand py-section-lg lg:py-section-xl"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col gap-gutter-md w-full">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.craftEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
            </div>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal w-full text-balance">
              {copy.craftTitle}
            </h2>
            <p className="font-body text-body-lg text-charcoal-soft w-full text-pretty">
              {copy.craftSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            {copy.distinctions.map((item) => (
              <article
                key={item.num}
                className={`lg:col-span-4 flex flex-col gap-gutter-md ${item.offsetClass}`}
              >
                <SilkImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  containerClassName="w-full aspect-[3/4] bg-unbleached-silk"
                />
                <div className="pt-gutter-sm flex flex-col gap-gutter-xs">
                  <div className="flex items-baseline justify-between gap-gutter-md">
                    <h3 className="font-title text-title-lg text-ink-charcoal">
                      {item.title}
                    </h3>
                    <span className="font-label text-label-sm text-charcoal-soft tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <p className="font-label text-body-md text-charcoal-soft text-pretty">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 4. Section III: Closing Heritage Manifesto & Macro Weave */}
      <RevealSection
        ariaLabel="Artisan Reflection"
        className="w-full border-t border-warm-sand py-section-lg lg:py-section-xl"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            <div className="lg:col-span-5">
              <SilkImage
                src="/images/heritage_frame_silk_texture.webp"
                alt={copy.quotePlateAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                containerClassName="w-full aspect-[3/4] bg-linen-off-white"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-gutter-xl">
              <span className="font-label text-label-sm uppercase text-charcoal-soft">
                {copy.quoteEyebrow}
              </span>
              <blockquote className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal text-pretty">
                {copy.quoteText}
              </blockquote>
              <p className="font-label text-body-md text-charcoal-soft">
                {copy.quoteAttr}
              </p>
              <div className="pt-gutter-md">
                <SilkCtaLink
                  href="/creations"
                  variant="cta"
                  className="font-label text-label-lg uppercase text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
                >
                  {copy.quoteCta}
                </SilkCtaLink>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
