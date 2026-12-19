"use client";

import { commonCopy } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { BrandSilkMark } from "@/components/SiteHeader";
import { SilkCtaLink } from "@/components/SilkFrame";

export function SiteFooter() {
  const { lang } = useLanguage();
  const copy = commonCopy[lang];

  return (
    <footer
      id="nha-det"
      className="w-full bg-unbleached-silk/80 border-t border-warm-sand"
    >
      <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-lg flex flex-col gap-section-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-stone-gray">
              {copy.house.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal">
              {copy.house.title}
            </h2>
            <p className="font-body text-body-md text-stone-gray max-w-prose">
              {copy.house.desc}
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-stone-gray">
                {copy.house.addrLabel}
              </span>
              <p className="font-label text-label-lg text-ink-charcoal">
                {copy.house.addressLine1}
                <br />
                {copy.house.addressLine2}
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-warm-sand/60">
              <span className="font-label text-label-sm uppercase text-stone-gray">
                {copy.house.hoursLabel}
              </span>
              <p className="font-label text-label-lg text-ink-charcoal tabular-nums">
                {copy.house.hours}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter-sm items-start">
            <span className="font-label text-label-sm uppercase text-stone-gray">
              {copy.house.contactLabel}
            </span>
            <a
              href="mailto:lienhe@tinhlua1960.vn"
              className="w-full inline-flex items-center justify-between gap-gutter-md font-label text-label-lg text-ink-charcoal border-b border-warm-sand pb-gutter-xs transition-opacity duration-link-hover ease-link-hover hover:opacity-65"
            >
              <span className="font-label text-label-sm uppercase text-stone-gray">
                {copy.house.domEmailLabel}
              </span>
              <span className="font-label text-label-lg">lienhe@tinhlua1960.vn</span>
            </a>
            <a
              href="mailto:international@tinhlua1960.vn"
              className="w-full inline-flex items-center justify-between gap-gutter-md font-label text-label-lg text-ink-charcoal border-b border-warm-sand pb-gutter-xs transition-opacity duration-link-hover ease-link-hover hover:opacity-65"
            >
              <span className="font-label text-label-sm uppercase text-stone-gray">
                {copy.house.intlEmailLabel}
              </span>
              <span className="font-label text-label-lg">international@tinhlua1960.vn</span>
            </a>
            <a
              href="tel:+842633861960"
              className="font-label text-label-lg text-ink-charcoal tabular-nums border-b border-warm-sand pb-gutter-xs transition-opacity duration-link-hover ease-link-hover hover:opacity-65"
            >
              <span>+84 263 386 1960</span>
            </a>
            <div className="mt-gutter-xs">
              <SilkCtaLink
                href="/silk-house#dat-lich"
                variant="cta"
                className="font-label text-label-lg uppercase text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-85"
              >
                {copy.house.cta}
              </SilkCtaLink>
            </div>
          </div>
        </div>

        <div className="pt-gutter-xl border-t border-warm-sand flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-md">
            <BrandSilkMark width={28} height={22} className="text-stone-gray shrink-0" />
            <span className="font-label text-label-sm uppercase text-stone-gray">
              {copy.footer.brand}
            </span>
          </div>
          <span className="font-label text-label-sm text-stone-gray">
            {copy.footer.tag}
          </span>
        </div>
      </div>
    </footer>
  );
}
