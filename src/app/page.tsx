import type { Metadata } from "next";
import { PAGE_TITLES } from "@/data/translations";
import { LookbookView } from "@/components/pages/LookbookView";

export const metadata: Metadata = {
  title: PAGE_TITLES["/"].vi,
  description:
    "Khám phá Tịnh Lụa Bảo Lộc (1960) — Lụa tơ tằm lưỡng hệ cao nguyên 850m giữ trọn keo tơ tự nhiên (Sericin), ủ trà xanh và nước suối ấm.",
  openGraph: {
    title: PAGE_TITLES["/"].vi,
    description:
      "Làng Lụa Bảo Lộc · Lâm Đồng từ 1960 — Không tẩy trắng, giữ nguyên lớp keo tơ sống và sắc thảo mộc B’Lao.",
    images: ["/images/lookbook_hero_silk_drapery.webp"],
  },
};

export default function LookbookPage() {
  return <LookbookView />;
}
