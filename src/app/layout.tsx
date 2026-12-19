import type { Metadata, Viewport } from "next";
import {
  Be_Vietnam_Pro,
  Crimson_Pro,
  Lato,
  Noto_Sans_JP,
  Noto_Sans_SC,
  Noto_Serif_JP,
  Noto_Serif_SC,
  Spline_Sans_Mono,
} from "next/font/google";
import "./globals.css";
import { PAGE_TITLES } from "@/data/translations";
import { LanguageProvider } from "@/lib/i18n";
import { DemoNotice } from "@/components/DemoNotice";
import { PageTopButton, SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const crimsonPro = Crimson_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-crimson-pro",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-lato",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-spline-sans-mono",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const notoSerifSc = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-noto-serif-sc",
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-noto-sans-sc",
  display: "swap",
});

const DEFAULT_TITLE = PAGE_TITLES["/"].vi;
const DEFAULT_DESCRIPTION =
  "Tịnh Lụa Bảo Lộc (từ năm 1960) — Thủ phủ tơ tằm trên vùng đất đỏ bazan độ cao 850 mét. Dệt lụa không tẩy trắng, giữ trọn keo tơ tự nhiên, ủ trà xanh và nước suối ấm.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tinh-lua.nklamweb.com"),
  title: {
    default: DEFAULT_TITLE,
    template: "%s",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Tịnh Lụa",
    "Lụa Bảo Lộc",
    "B'Lao Silk",
    "Mulberry Silk",
    "Lụa tơ tằm nguyên bản",
    "Lâm Đồng",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
    siteName: "TỊNH LỤA 1960",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/lookbook_hero_silk_drapery.webp",
        width: 1600,
        height: 1000,
        alt: "Lụa tơ tằm Bảo Lộc Tịnh Lụa 1960",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/lookbook_hero_silk_drapery.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#F3EFEA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    crimsonPro.variable,
    lato.variable,
    splineSansMono.variable,
    beVietnamPro.variable,
    notoSerifJp.variable,
    notoSansJp.variable,
    notoSerifSc.variable,
    notoSansSc.variable,
  ].join(" ");

  return (
    <html lang="vi" className={fontVars}>
      <body className="silk-page-bg text-ink-charcoal font-body antialiased selection:bg-warm-sand/60 selection:text-ink-charcoal">
        <LanguageProvider>
          <SmoothScrollProvider>
            <div className="min-h-screen flex flex-col overflow-x-clip">
              <DemoNotice />
              <SiteHeader />
              <main id="top" className="flex-1">
                {children}
              </main>
              <SiteFooter />
              <PageTopButton />
            </div>
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
