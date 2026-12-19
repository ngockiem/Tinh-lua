"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowUp, X } from "lucide-react";
import { commonCopy, LANGUAGES } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { SilkNavLink } from "@/components/SilkFrame";

const NAV_ITEMS = [
  { href: "/heritage", key: "essence" as const },
  { href: "/silk-art", key: "collection" as const },
  { href: "/creations", key: "creations" as const },
  { href: "/craftsmanship", key: "weaves" as const },
  { href: "/silk-house", key: "house" as const },
];

export function BrandSilkMark({
  width = 42,
  height = 31,
  className = "text-ink-charcoal shrink-0",
}: {
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 29.5H39.5C42.5 29.5 44 27.8 44 26C44 24.2 42.5 22.5 39.5 22.5H10C7 22.5 5.5 20.8 5.5 19C5.5 17.2 7 15.5 10 15.5H37.5C40.5 15.5 42 13.8 42 12C42 10.2 40.5 8.5 37.5 8.5H12.5C9.5 8.5 8 7.1 8 5.5C8 4 9.5 3 12 3H35"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const { lang, setLang } = useLanguage();
  const copy = commonCopy[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [normalizedPath]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 inset-x-0 z-40 bg-unbleached-silk/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin h-16 lg:h-[84px] flex items-center justify-between gap-gutter-md">
          <Link
            href="/"
            aria-label="TỊNH LỤA 1960"
            className="inline-flex items-center gap-gutter-md text-ink-charcoal group transition-opacity duration-link-hover ease-link-hover hover:opacity-75 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink-charcoal shrink-0"
          >
            <BrandSilkMark
              width={42}
              height={31}
              className="text-ink-charcoal shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <span className="font-title text-title-lg tracking-widest uppercase text-ink-charcoal whitespace-nowrap">
              TỊNH LỤA
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-gutter-lg"
          >
            {NAV_ITEMS.map((item) => (
              <SilkNavLink
                key={item.href}
                href={item.href}
                active={normalizedPath === item.href}
                className="font-label text-label-sm uppercase text-ink-charcoal whitespace-nowrap transition-opacity duration-link-hover ease-link-hover hover:opacity-75"
              >
                {copy.nav[item.key]}
              </SilkNavLink>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-md shrink-0">
            <div
              role="group"
              aria-label="Ngôn ngữ / Language / 言語 / 语言"
              className="hidden sm:inline-flex items-center gap-gutter-xs"
            >
              {LANGUAGES.map((l, idx) => (
                <span key={l.code} className="inline-flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => setLang(l.code)}
                    aria-pressed={lang === l.code}
                    className={`cursor-pointer font-label text-label-sm uppercase transition-opacity hover:opacity-70 ${
                      lang === l.code
                        ? "text-ink-charcoal border-b border-ink-charcoal"
                        : "text-stone-gray"
                    }`}
                  >
                    {l.label}
                  </button>
                  {idx < LANGUAGES.length - 1 && (
                    <span className="font-label text-label-sm text-stone-gray" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Compact Language Switcher for tiny mobile (<sm) + Editorial Menu Trigger */}
            <div
              role="group"
              aria-label="Language"
              className="inline-flex sm:hidden items-center gap-1"
            >
              {LANGUAGES.map((l, idx) => (
                <span key={l.code} className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={() => setLang(l.code)}
                    aria-pressed={lang === l.code}
                    className={`cursor-pointer font-label text-[10px] uppercase px-0.5 transition-opacity ${
                      lang === l.code
                        ? "text-ink-charcoal border-b border-ink-charcoal"
                        : "text-stone-gray"
                    }`}
                  >
                    {l.label}
                  </button>
                  {idx < LANGUAGES.length - 1 && (
                    <span className="text-[10px] text-stone-gray mx-0.5" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={copy.mobile.openMenu}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center gap-2.5 text-ink-charcoal px-1.5 py-1.5 -mr-1.5 transition-opacity duration-link-hover ease-link-hover hover:opacity-70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink-charcoal cursor-pointer"
            >
              <span className="font-label text-label-sm tracking-widest uppercase">
                {copy.mobile.menuButton}
              </span>
              <span className="inline-flex flex-col justify-center gap-1.5 w-5 h-4" aria-hidden="true">
                <span className="block w-full h-px bg-ink-charcoal" />
                <span className="block w-3.5 h-px bg-ink-charcoal ml-auto" />
              </span>
            </button>
          </div>
        </div>

        {/* Flowing Silk Ribbon Bottom Edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-full h-6 sm:h-7 pointer-events-none overflow-hidden"
        >
          <div className="w-[200%] h-full silk-header-track-1">
            <svg
              viewBox="0 0 2880 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                d="M 0 0 L 2880 0 L 2880 12 C 2700 22, 2340 4, 2160 13 C 1980 22, 1620 4, 1440 12 C 1260 22, 900 4, 720 13 C 540 22, 180 4, 0 12 Z"
                fill="rgba(243, 239, 234, 0.92)"
              />
              <path
                d="M 0 12 C 180 4, 540 22, 720 13 C 900 4, 1260 22, 1440 12 C 1620 4, 1980 22, 2160 13 C 2340 4, 2700 22, 2880 12"
                stroke="#CFC4B6"
                strokeWidth="1.05"
              />
            </svg>
          </div>
          <div className="absolute inset-0 w-[200%] h-full silk-header-track-2">
            <svg
              viewBox="0 0 2880 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                d="M 0 18 C 240 8, 480 26, 720 16 C 960 6, 1200 25, 1440 18 C 1680 8, 1920 26, 2160 16 C 2400 6, 2640 25, 2880 18"
                stroke="rgba(184, 172, 158, 0.65)"
                strokeWidth="0.95"
              />
            </svg>
          </div>
          <div className="absolute inset-0 w-[200%] h-full silk-header-track-3">
            <svg
              viewBox="0 0 2880 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                d="M 0 9 C 220 23, 500 5, 720 19 C 940 27, 1220 6, 1440 9 C 1660 23, 1940 5, 2160 19 C 2380 27, 2660 6, 2880 9"
                stroke="rgba(184, 172, 158, 0.45)"
                strokeWidth="0.85"
              />
              <path
                d="M 0 22 C 260 10, 520 25, 720 12 C 920 1, 1180 24, 1440 22 C 1700 10, 1960 25, 2160 12 C 2360 1, 2620 24, 2880 22"
                stroke="rgba(184, 172, 158, 0.35)"
                strokeWidth="0.75"
              />
            </svg>
          </div>
        </div>
      </header>

      {/* Mobile Silk Curtain Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng"
            className="fixed inset-0 z-50 lg:hidden bg-unbleached-silk/95 backdrop-blur-md flex flex-col justify-between"
          >
            <div className="px-page-margin-mobile py-gutter-lg border-b border-warm-sand flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-gutter-md"
              >
                <BrandSilkMark width={32} height={24} className="text-ink-charcoal shrink-0" />
                <span className="font-title text-title-lg tracking-widest uppercase text-ink-charcoal">
                  TỊNH LỤA
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={copy.mobile.closeMenu}
                className="inline-flex items-center gap-2 px-2 py-1.5 -mr-2 text-ink-charcoal transition-opacity duration-200 hover:opacity-70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink-charcoal cursor-pointer"
              >
                <span className="font-label text-label-sm tracking-widest uppercase">
                  {copy.mobile.closeLabel}
                </span>
                <X className="w-[18px] h-[18px]" strokeWidth={1.35} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile Primary"
              data-lenis-prevent
              className="flex-1 flex flex-col justify-center px-page-margin-mobile py-6 overflow-y-auto"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isCurrent = normalizedPath === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + idx * 0.04, duration: 0.28 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isCurrent ? "page" : undefined}
                      className="group flex items-center justify-between py-4 border-b border-warm-sand/70 text-ink-charcoal transition-opacity duration-200 hover:opacity-75"
                    >
                      <span className="inline-flex items-baseline gap-4">
                        <span className="font-label text-label-sm text-stone-gray tabular-nums">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-headline text-headline-lg-mobile ${
                            isCurrent ? "italic" : ""
                          }`}
                        >
                          {copy.nav[item.key]}
                        </span>
                      </span>
                      {isCurrent ? (
                        <BrandSilkMark
                          width={24}
                          height={18}
                          className="text-ink-charcoal shrink-0"
                        />
                      ) : (
                        <span
                          className="font-label text-label-sm text-stone-gray opacity-50 group-hover:opacity-100 transition-opacity"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="px-page-margin-mobile py-6 border-t border-warm-sand flex items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Ngôn ngữ / Language / 言語 / 语言"
                className="inline-flex items-center gap-gutter-sm"
              >
                {LANGUAGES.map((l, idx) => (
                  <span key={l.code} className="inline-flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setLang(l.code)}
                      aria-pressed={lang === l.code}
                      className={`cursor-pointer font-label text-label-sm uppercase transition-opacity hover:opacity-70 ${
                        lang === l.code
                          ? "text-ink-charcoal border-b border-ink-charcoal"
                          : "text-stone-gray"
                      }`}
                    >
                      {l.label}
                    </button>
                    {idx < LANGUAGES.length - 1 && (
                      <span className="font-label text-label-sm text-stone-gray" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <span className="font-label text-label-sm uppercase text-stone-gray">
                {copy.mobile.location}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function PageTopButton() {
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const copy = commonCopy[lang];
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="page-top-btn"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          type="button"
          onClick={() => {
            if (lenis) {
              lenis.scrollTo(0, { duration: 1.0 });
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          aria-label={copy.mobile.pageTop}
          className="fixed bottom-5 right-4 lg:bottom-8 lg:right-8 z-40 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-unbleached-silk/90 backdrop-blur-sm border border-warm-sand text-ink-charcoal inline-flex items-center justify-center shadow-sm hover:border-ink-charcoal hover:bg-unbleached-silk focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink-charcoal cursor-pointer"
        >
          <ArrowUp className="w-[15px] h-[15px]" strokeWidth={1.35} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
