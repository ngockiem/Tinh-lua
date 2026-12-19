import type { Metadata } from "next";
import { PAGE_TITLES } from "@/data/translations";
import { SilkHouseView } from "@/components/pages/SilkHouseView";

export const metadata: Metadata = {
  title: PAGE_TITLES["/silk-house"].vi,
  description:
    "Đặt lịch ghé thăm riêng tư Nhà Lụa Tịnh Lụa tại 24 Trần Phú, Bảo Lộc — Thưởng trà B’Lao, thử 40+ dòng lụa 12–24 momme và may đo riêng.",
  openGraph: {
    title: PAGE_TITLES["/silk-house"].vi,
    description:
      "Không gian kiến trúc đá travertine tiếp đón riêng tư theo lịch hẹn tại Bảo Lộc, Lâm Đồng.",
    images: ["/images/silk_house_house_atelier_exterior.webp"],
  },
};

export default function SilkHousePage() {
  return <SilkHouseView />;
}
