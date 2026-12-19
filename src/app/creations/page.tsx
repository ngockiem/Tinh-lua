import type { Metadata } from "next";
import { PAGE_TITLES } from "@/data/translations";
import { CreationsView } from "@/components/pages/CreationsView";

export const metadata: Metadata = {
  title: PAGE_TITLES["/creations"].vi,
  description:
    "Tuyển tập 7 tạo tác lụa Bảo Lộc từ 14 đến 24 Momme: Sương Mai, Ô Long Trầm, Đũi Tơ Lặng, Khăn Hoàng Hôn, Gấm Hoa Chìm, Lụa Mây Trời và Lụa Chàm.",
  openGraph: {
    title: PAGE_TITLES["/creations"].vi,
    description:
      "Bảy tạo tác tiêu biểu từ kén tằm B’Lao phục vụ giới mộ điệu tại Việt Nam, Trung Quốc, Nhật Bản và Hoa Kỳ.",
    images: ["/images/creations_creation_suong_mai_drape.webp"],
  },
};

export default function CreationsPage() {
  return <CreationsView />;
}
