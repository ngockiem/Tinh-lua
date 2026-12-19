import type { Metadata } from "next";
import { PAGE_TITLES } from "@/data/translations";
import { SilkArtView } from "@/components/pages/SilkArtView";

export const metadata: Metadata = {
  title: PAGE_TITLES["/silk-art"].vi,
  description:
    "Nghệ thuật dệt thưa 12–24 Momme, 0% tẩy trắng và bảng so sánh độ rủ tự nhiên của lụa Sương Mai, Đũi Se Tay và Lãnh Nguyên Bảo Lộc.",
  openGraph: {
    title: PAGE_TITLES["/silk-art"].vi,
    description:
      "Từ 12.000 sợi tơ đến một nếp rủ điềm tĩnh — Ba độ dày cốt lõi của tơ lụa Bảo Lộc.",
    images: ["/images/silk_art_art_collage_center.webp"],
  },
};

export default function SilkArtPage() {
  return <SilkArtView />;
}
