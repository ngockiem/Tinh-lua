"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

interface FrameGeometry {
  w: number;
  h: number;
  d: string;
}

function buildSilkFramePath(el: HTMLElement, isPillButton: boolean): FrameGeometry {
  const w = Math.max(40, Math.round(el.offsetWidth));
  const h = Math.max(24, Math.round(el.offsetHeight));

  const yTop = isPillButton ? 2 : 3;
  const yBottom = isPillButton ? h - 2 : h - 4;
  const yInner = yBottom - (isPillButton ? 3.5 : 4.5);

  let d: string;
  if (isPillButton) {
    const rOuter = (yBottom - yTop) / 2;
    const rInner = (yInner - yTop) / 2;
    const xLeft = Math.round(rOuter) + 2;
    const xRight = w - xLeft;
    d = `M ${xLeft} ${yBottom} H ${xRight} A ${rOuter} ${rOuter} 0 0 0 ${xRight} ${yTop} H ${xLeft} A ${rInner} ${rInner} 0 0 0 ${xLeft} ${yInner} H ${xRight}`;
  } else {
    const xLeft = 10;
    const xRight = w - 10;
    d = `M ${xLeft} ${yBottom} L ${xRight} ${yBottom} C ${w - 2} ${yBottom} ${w - 2} ${yTop} ${xRight} ${yTop} L ${xLeft} ${yTop} C 2 ${yTop} 2 ${yInner} ${xLeft} ${yInner} L ${xRight} ${yInner}`;
  }

  return { w, h, d };
}

function useSilkFrameGeometry(isPillButton: boolean) {
  const ref = useRef<HTMLElement | null>(null);
  const { lang } = useLanguage();
  const [geom, setGeom] = useState<FrameGeometry>({ w: 120, h: 38, d: "" });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setGeom(buildSilkFramePath(el, isPillButton));
  }, [isPillButton]);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, lang]);

  return { ref, geom };
}

function SilkBoltSvg({ geom }: { geom: FrameGeometry }) {
  return (
    <svg
      className="silk-nav-bolt-frame"
      viewBox={`0 0 ${geom.w} ${geom.h}`}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={geom.d}
        pathLength={100}
        stroke="currentColor"
        strokeWidth={1.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SilkNavLink({
  href,
  active,
  className = "",
  children,
}: {
  href: string;
  active?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const { ref, geom } = useSilkFrameGeometry(false);

  return (
    <Link
      href={href}
      ref={ref as React.Ref<HTMLAnchorElement>}
      aria-current={active ? "page" : undefined}
      className={`silk-nav-link ${active ? "is-active" : ""} ${className}`}
    >
      <span>{children}</span>
      <SilkBoltSvg geom={geom} />
    </Link>
  );
}

export function SilkCtaLink({
  href,
  className = "",
  variant = "cta",
  children,
}: {
  href: string;
  className?: string;
  variant?: "cta" | "solid" | "outline";
  children: React.ReactNode;
}) {
  const isPill = variant === "solid" || variant === "outline";
  const { ref, geom } = useSilkFrameGeometry(isPill);

  const variantClass =
    variant === "solid"
      ? "silk-btn-solid"
      : variant === "outline"
        ? "silk-btn-outline"
        : "silk-cta-link";

  return (
    <Link
      href={href}
      ref={ref as React.Ref<HTMLAnchorElement>}
      className={`${variantClass} ${className}`}
    >
      <span>{children}</span>
      <SilkBoltSvg geom={geom} />
    </Link>
  );
}

export function SilkActionButton({
  type = "button",
  variant = "solid",
  className = "",
  onClick,
  children,
}: {
  type?: "button" | "submit";
  variant?: "solid" | "outline" | "cta";
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const isPill = variant === "solid" || variant === "outline";
  const { ref, geom } = useSilkFrameGeometry(isPill);

  const variantClass =
    variant === "solid"
      ? "silk-btn-solid"
      : variant === "outline"
        ? "silk-btn-outline"
        : "silk-cta-link";

  return (
    <button
      type={type}
      ref={ref as React.Ref<HTMLButtonElement>}
      onClick={onClick}
      className={`${variantClass} cursor-pointer ${className}`}
    >
      <span>{children}</span>
      <SilkBoltSvg geom={geom} />
    </button>
  );
}
