import { congSanNghetSauMua } from "@/content/blog/cong-san-nghet-sau-mua";
import { dauHieuCongThoatNuocBiNghet } from "@/content/blog/dau-hieu-cong-thoat-nuoc-bi-nghet";
import { dauHieuHamCauDay } from "@/content/blog/dau-hieu-ham-cau-day";
import { giaThongCongHutHamCau } from "@/content/blog/gia-thong-cong-hut-ham-cau";
import { hutHamCauTaiHienTruong } from "@/content/blog/hut-ham-cau-tai-hien-truong";
import { khiNaoCanHutHamCau } from "@/content/blog/khi-nao-can-hut-ham-cau";
import { khiNaoPhaiDaoOngDucSan } from "@/content/blog/khi-nao-phai-dao-ong-duc-san";
import { khongTuThongCongBangHoaChat } from "@/content/blog/khong-tu-thong-cong-bang-hoa-chat";
import { khongXaGiayUotXuongBonCau } from "@/content/blog/khong-xa-giay-uot-xuong-bon-cau";
import { luoiChanTocNhaTamHanCheNghetCong } from "@/content/blog/luoi-chan-toc-nha-tam-han-che-nghet-cong";
import { meoVeSinhBonRuaKhongDoDauMo } from "@/content/blog/meo-ve-sinh-bon-rua-khong-do-dau-mo";
import { muiHoiCongNhaTam } from "@/content/blog/mui-hoi-cong-nha-tam";
import { nguyenNhanCongThoatNuocBiNghet } from "@/content/blog/nguyen-nhan-cong-thoat-nuoc-bi-nghet";
import { thongCongBangMayLoXo } from "@/content/blog/thong-cong-bang-may-lo-xo";
import type { BlogCategory, BlogPost } from "@/content/blog/types";

export type { BlogCategory, BlogPost } from "@/content/blog/types";

export const postsHref = "/blog";

export const posts: BlogPost[] = [
  congSanNghetSauMua,
  muiHoiCongNhaTam,
  khongTuThongCongBangHoaChat,
  meoVeSinhBonRuaKhongDoDauMo,
  luoiChanTocNhaTamHanCheNghetCong,
  khongXaGiayUotXuongBonCau,
  dauHieuCongThoatNuocBiNghet,
  nguyenNhanCongThoatNuocBiNghet,
  thongCongBangMayLoXo,
  khiNaoPhaiDaoOngDucSan,
  dauHieuHamCauDay,
  khiNaoCanHutHamCau,
  hutHamCauTaiHienTruong,
  giaThongCongHutHamCau,
];

export const blogCategories: { id: BlogCategory; label: string }[] = [
  { id: "drain", label: "Thông cống" },
  { id: "septic", label: "Hút hầm cầu" },
  { id: "pricing", label: "Chi phí" },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostsBySlugs(slugs: string[]): BlogPost[] {
  return slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => Boolean(post));
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return posts.filter((post) => post.category === category);
}

export function postPath(slug: string): string {
  return `${postsHref}/${slug}`;
}
