import type { Metadata } from "next";
import { PAGE_TITLES } from "@/data/translations";
import { CraftsmanshipView } from "@/components/pages/CraftsmanshipView";

export const metadata: Metadata = {
  title: PAGE_TITLES["/craftsmanship"].vi,
  description:
    "Hành trình bốn chương kỹ nghệ dệt Bảo Lộc: giao thoa phương Tây – Á Đông cùng bí quyết ươm tơ nước suối ấm 65°C và ủ trà xanh.",
  openGraph: {
    title: PAGE_TITLES["/craftsmanship"].vi,
    description:
      "Ươm tơ suối ấm 65°C, ủ trà B’Lao và sáu chuẩn mực tạo nên thước lụa xuất khẩu bốn thị trường.",
    images: ["/images/craftsmanship_craft_art_01_origin.webp"],
  },
};

export default function CraftsmanshipPage() {
  return <CraftsmanshipView />;
}
