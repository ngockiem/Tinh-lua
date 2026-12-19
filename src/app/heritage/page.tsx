import type { Metadata } from "next";
import { PAGE_TITLES } from "@/data/translations";
import { HeritageView } from "@/components/pages/HeritageView";

export const metadata: Metadata = {
  title: PAGE_TITLES["/heritage"].vi,
  description:
    "Biên niên sử Tịnh Lụa Bảo Lộc từ 1960 đến 2026: kén tằm lưỡng hệ 850m đất đỏ bazan và bí quyết giữ trọn keo tơ tự nhiên qua ba thế hệ.",
  openGraph: {
    title: PAGE_TITLES["/heritage"].vi,
    description:
      "Sáu thập kỷ gìn giữ sợi tơ ngà Bảo Lộc không tẩy trắng, dệt thở và ủ lá trà B’Lao.",
    images: ["/images/heritage_story_1_basalt_mulberry.webp"],
  },
};

export default function HeritagePage() {
  return <HeritageView />;
}
