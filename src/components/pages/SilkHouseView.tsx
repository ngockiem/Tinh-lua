"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar as CalendarIcon,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import { calLocale, commonCopy, silkHouseCopy } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import { SilkImage } from "@/components/SilkImage";
import { SilkActionButton } from "@/components/SilkFrame";
import { RevealSection } from "@/components/RevealSection";

type PurposeKey = "fitting" | "archive" | "partner";

export function SilkHouseView() {
  const { lang } = useLanguage();
  const copy = silkHouseCopy[lang];
  const common = commonCopy[lang];
  const cal = calLocale[lang];

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [purpose, setPurpose] = useState<PurposeKey>("fitting");
  const [note, setNote] = useState("");

  const [calOpen, setCalOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [purposeOpen, setPurposeOpen] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    date?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const calWrapRef = useRef<HTMLDivElement | null>(null);
  const purposeWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (calWrapRef.current && !calWrapRef.current.contains(target)) {
        setCalOpen(false);
      }
      if (purposeWrapRef.current && !purposeWrapRef.current.contains(target)) {
        setPurposeOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCalOpen(false);
        setPurposeOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const purposeOptions: { value: PurposeKey; label: string }[] = [
    { value: "fitting", label: copy.form.opt1 },
    { value: "archive", label: copy.form.opt2 },
    { value: "partner", label: copy.form.opt3 },
  ];
  const currentPurposeLabel =
    purposeOptions.find((o) => o.value === purpose)?.label ?? copy.form.opt1;

  const calendarDays = useMemo(() => {
    const y = viewMonth.getFullYear();
    const m = viewMonth.getMonth();
    const firstDay = new Date(y, m, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(y, m + 1, 0).getDate();

    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const cells: ({ date: Date; disabled: boolean } | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(y, m, d);
      cells.push({ date, disabled: date < todayStart });
    }
    return cells;
  }, [viewMonth]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; contact?: string; date?: string } = {};
    if (!name.trim()) nextErrors.name = copy.form.errMissingName;
    if (!contact.trim()) nextErrors.contact = copy.form.errMissingContact;
    if (!selectedDate) nextErrors.date = copy.form.errMissingDate;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setName("");
    setContact("");
    setSelectedDate(null);
    setNote("");
  };

  return (
    <div>
      {/* BAND 1: EDITORIAL OPENING SPREAD & ARCHITECTURAL SILK HOUSE HERO PLATE */}
      <section
        aria-label="Nhà Lụa Bảo Lộc"
        className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin pt-section-sm lg:pt-section-lg pb-section-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-stretch pb-gutter-2xl mb-gutter-2xl border-b border-warm-sand">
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

        <figure className="flex flex-col gap-gutter-sm">
          <SilkImage
            src="/images/silk_house_house_atelier_exterior.webp"
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            containerClassName="w-full aspect-[16/9] bg-linen-off-white"
          />
          <figcaption className="pt-gutter-xs flex flex-wrap items-baseline justify-between gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-charcoal-soft">
              {copy.heroCaption}
            </span>
            <span className="font-label text-label-sm uppercase text-charcoal-soft tabular-nums">
              {copy.heroHours}
            </span>
          </figcaption>
        </figure>
      </section>

      {/* BAND 2: SIX QUIET ROOMS (ASYMMETRIC STAGGERED GALLERY) */}
      <RevealSection className="w-full bg-linen-off-white/75 border-t border-warm-sand py-section-lg lg:py-section-xl">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col gap-gutter-md w-full">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.roomsEyebrow}
              </span>
              <div className="flex-1 h-px bg-warm-sand" aria-hidden="true" />
            </div>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-charcoal w-full text-balance">
              {copy.roomsTitle}
            </h2>
            <p className="font-body text-body-lg text-charcoal-soft w-full text-pretty">
              {copy.roomsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            {copy.rooms.map((room) => (
              <article
                key={room.num}
                className={`lg:col-span-4 flex flex-col gap-gutter-md ${room.offsetClass}`}
              >
                <SilkImage
                  src={room.src}
                  alt={room.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  containerClassName="w-full aspect-[3/4] bg-unbleached-silk"
                />
                <div className="pt-gutter-sm border-t border-warm-sand flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-charcoal-soft tabular-nums">
                    {room.num}
                  </span>
                  <h3 className="font-title text-title-lg text-ink-charcoal">
                    {room.title}
                  </h3>
                  <p className="font-label text-body-md text-charcoal-soft text-pretty">
                    {room.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* BAND 3: PRIVATE APPOINTMENT & FOUR-MARKET CONCIERGE (#dat-lich) */}
      <section
        id="dat-lich"
        className="w-full border-t border-warm-sand py-section-lg lg:py-section-xl"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            {/* Left Column: Address, Hours, Facade & International Concierge */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-charcoal-soft">
                  {copy.visitEyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal">
                  {copy.visitTitle}
                </h2>
                <p className="font-body text-body-lg text-charcoal-soft text-pretty">
                  {copy.visitDesc}
                </p>
              </div>

              <div className="pt-gutter-lg border-t border-warm-sand grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center">
                <div className="sm:col-span-5">
                  <SilkImage
                    src="/images/silk_house_house_blao_facade.webp"
                    alt={copy.visitFacadeAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 220px"
                    containerClassName="w-full aspect-[4/3] bg-linen-off-white"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-charcoal-soft">
                      {copy.visitAddrLabel}
                    </span>
                    <p className="font-label text-label-lg text-ink-charcoal">
                      {common.house.addressLine1}
                      <br />
                      {common.house.addressLine2}
                    </p>
                  </div>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-warm-sand/60">
                    <span className="font-label text-label-sm uppercase text-charcoal-soft">
                      {copy.visitHoursLabel}
                    </span>
                    <p className="font-label text-label-lg text-ink-charcoal tabular-nums">
                      {common.house.hours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-gutter-lg border-t border-warm-sand flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-charcoal-soft">
                  {copy.visitIntlLabel}
                </span>
                <p className="font-body text-body-md text-charcoal-soft text-pretty">
                  {copy.visitIntlDesc}
                </p>
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <a
                    href="mailto:lienhe@tinhlua1960.vn"
                    className="inline-flex items-center justify-between gap-gutter-md py-gutter-xs border-b border-warm-sand text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-65"
                  >
                    <span className="font-label text-label-sm uppercase text-charcoal-soft">
                      {common.house.domEmailLabel}
                    </span>
                    <span className="font-label text-body-md text-ink-charcoal">
                      lienhe@tinhlua1960.vn
                    </span>
                  </a>
                  <a
                    href="mailto:international@tinhlua1960.vn"
                    className="inline-flex items-center justify-between gap-gutter-md py-gutter-xs border-b border-warm-sand text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-65"
                  >
                    <span className="font-label text-label-sm uppercase text-charcoal-soft">
                      {common.house.intlEmailLabel}
                    </span>
                    <span className="font-label text-body-md text-ink-charcoal">
                      international@tinhlua1960.vn
                    </span>
                  </a>
                  <a
                    href="tel:+842633861960"
                    className="inline-flex items-center justify-between gap-gutter-md py-gutter-xs border-b border-warm-sand text-ink-charcoal transition-opacity duration-link-hover ease-link-hover hover:opacity-65"
                  >
                    <span className="font-label text-label-sm uppercase text-charcoal-soft">
                      {copy.visitIntlLineLabel}
                    </span>
                    <span className="font-label text-body-md text-ink-charcoal tabular-nums">
                      +84 263 386 1960
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Quiet Editorial Hairline Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-xl" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="guest-name"
                      className="font-label text-label-sm uppercase text-charcoal-soft"
                    >
                      {copy.form.nameLabel}
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder={copy.form.namePlaceholder}
                      className="w-full bg-transparent border-0 border-b border-warm-sand px-0 py-gutter-sm font-body text-body-lg text-ink-charcoal placeholder:text-stone-gray focus:outline-none focus:border-ink-charcoal rounded-none transition-colors"
                    />
                    {errors.name && (
                      <p className="font-body text-sm text-red-700 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="guest-contact"
                      className="font-label text-label-sm uppercase text-charcoal-soft"
                    >
                      {copy.form.contactLabel}
                    </label>
                    <input
                      id="guest-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact)
                          setErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder={copy.form.contactPlaceholder}
                      className="w-full bg-transparent border-0 border-b border-warm-sand px-0 py-gutter-sm font-body text-body-lg text-ink-charcoal placeholder:text-stone-gray focus:outline-none focus:border-ink-charcoal rounded-none transition-colors"
                    />
                    {errors.contact && (
                      <p className="font-body text-sm text-red-700 mt-1">{errors.contact}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl">
                  {/* Custom Anchored Date Picker */}
                  <div ref={calWrapRef} className="relative flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-charcoal-soft">
                      {copy.form.dateLabel}
                    </span>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-expanded={calOpen}
                      onClick={() => {
                        setCalOpen((o) => !o);
                        setPurposeOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-gutter-sm bg-transparent border-0 border-b border-warm-sand px-0 py-gutter-sm font-body text-body-lg text-left focus:outline-none focus:border-ink-charcoal rounded-none transition-colors duration-200 cursor-pointer ${
                        selectedDate ? "text-ink-charcoal" : "text-stone-gray"
                      }`}
                    >
                      <span>
                        {selectedDate
                          ? cal.formatDate(selectedDate)
                          : copy.form.datePlaceholder}
                      </span>
                      <CalendarIcon
                        className="w-[18px] h-[18px] text-charcoal-soft shrink-0"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </button>
                    {errors.date && (
                      <p className="font-body text-sm text-red-700 mt-1">{errors.date}</p>
                    )}

                    <AnimatePresence>
                      {calOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute top-full left-0 right-0 mt-1 z-30 bg-unbleached-silk border border-warm-sand p-gutter-md shadow-sm min-w-[272px]"
                        >
                          <div className="flex items-center justify-between pb-gutter-sm mb-gutter-sm border-b border-warm-sand">
                            <button
                              type="button"
                              onClick={() =>
                                setViewMonth(
                                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1)
                                )
                              }
                              aria-label="Previous month"
                              className="p-1 text-ink-charcoal hover:bg-linen-off-white cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <span className="font-label text-label-sm uppercase text-ink-charcoal">
                              {cal.months[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setViewMonth(
                                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)
                                )
                              }
                              aria-label="Next month"
                              className="p-1 text-ink-charcoal hover:bg-linen-off-white cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center mb-1">
                            {cal.weekdays.map((wd) => (
                              <span
                                key={wd}
                                className="font-label text-label-sm text-stone-gray py-1"
                              >
                                {wd}
                              </span>
                            ))}
                          </div>

                          <div className="grid grid-cols-7 gap-1">
                            {calendarDays.map((cell, i) => {
                              if (!cell) {
                                return <span key={`empty-${i}`} className="py-1.5" />;
                              }
                              const isSelected =
                                selectedDate &&
                                cell.date.toDateString() === selectedDate.toDateString();
                              return (
                                <button
                                  key={cell.date.toISOString()}
                                  type="button"
                                  disabled={cell.disabled}
                                  onClick={() => {
                                    setSelectedDate(cell.date);
                                    setCalOpen(false);
                                    if (errors.date)
                                      setErrors((p) => ({ ...p, date: undefined }));
                                  }}
                                  className={`font-label text-label-sm tabular-nums py-1.5 transition-colors duration-150 ${
                                    cell.disabled
                                      ? "text-stone-gray/50 cursor-not-allowed"
                                      : isSelected
                                        ? "bg-ink-charcoal text-unbleached-silk cursor-pointer"
                                        : "text-ink-charcoal hover:bg-linen-off-white cursor-pointer"
                                  }`}
                                >
                                  {cell.date.getDate()}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Custom Anchored Select-Box */}
                  <div ref={purposeWrapRef} className="relative flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-charcoal-soft">
                      {copy.form.purposeLabel}
                    </span>
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={purposeOpen}
                      onClick={() => {
                        setPurposeOpen((o) => !o);
                        setCalOpen(false);
                      }}
                      className="w-full flex items-center justify-between gap-gutter-sm bg-transparent border-0 border-b border-warm-sand px-0 py-gutter-sm font-body text-body-lg text-left text-ink-charcoal focus:outline-none focus:border-ink-charcoal rounded-none transition-colors duration-200 cursor-pointer"
                    >
                      <span className="truncate">{currentPurposeLabel}</span>
                      <ChevronDown
                        className={`w-[18px] h-[18px] text-charcoal-soft shrink-0 transition-transform duration-200 ${
                          purposeOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {purposeOpen && (
                        <motion.ul
                          role="listbox"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute top-full left-0 right-0 mt-1 z-30 bg-unbleached-silk border border-warm-sand shadow-sm divide-y divide-warm-sand/60"
                        >
                          {purposeOptions.map((opt) => {
                            const selected = opt.value === purpose;
                            return (
                              <li key={opt.value} role="option" aria-selected={selected}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPurpose(opt.value);
                                    setPurposeOpen(false);
                                  }}
                                  className={`w-full flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm text-left font-body text-body-md text-ink-charcoal transition-colors duration-150 cursor-pointer ${
                                    selected
                                      ? "bg-linen-off-white/75"
                                      : "hover:bg-linen-off-white"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  <Check
                                    className={`w-4 h-4 text-ink-charcoal shrink-0 ${
                                      selected ? "opacity-100" : "opacity-0"
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="guest-note"
                    className="font-label text-label-sm uppercase text-charcoal-soft"
                  >
                    {copy.form.noteLabel}
                  </label>
                  <textarea
                    id="guest-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={copy.form.notePlaceholder}
                    className="w-full bg-transparent border-0 border-b border-warm-sand px-0 py-gutter-sm font-body text-body-lg text-ink-charcoal placeholder:text-stone-gray focus:outline-none focus:border-ink-charcoal rounded-none resize-none transition-colors"
                  />
                </div>

                <div className="pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
                  <SilkActionButton
                    type="submit"
                    variant="solid"
                    className="font-label text-label-lg uppercase rounded-none"
                  >
                    {copy.form.submit}
                  </SilkActionButton>
                  <span className="font-label text-label-sm uppercase text-charcoal-soft">
                    {copy.form.replyNote}
                  </span>
                </div>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="p-gutter-md bg-linen-off-white border border-warm-sand font-body text-body-md text-ink-charcoal"
                    >
                      {copy.form.confirm}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: VISITING & SERICIN CARE FAQ ACCORDION */}
      <RevealSection className="w-full bg-linen-off-white/60 border-t border-warm-sand py-section-lg lg:py-section-xl">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-charcoal-soft tracking-widest">
                {copy.faqEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-charcoal text-balance">
                {copy.faqTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-warm-sand border-y border-warm-sand">
              {copy.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-gutter-lg">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-gutter-md text-left cursor-pointer group focus:outline-none"
                    >
                      <h3 className="font-title text-title-lg text-ink-charcoal group-hover:opacity-75 transition-opacity">
                        {faq.q}
                      </h3>
                      <span className="text-ink-charcoal shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4" strokeWidth={1.35} aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.35} aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="font-body text-body-lg text-charcoal-soft pt-gutter-md pr-8 leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
