import type { BlogPost } from "@/content/blog/types";
import { media } from "@/content/media";

export const hutHamCauTaiHienTruong: BlogPost = {
  slug: "hut-ham-cau-tai-hien-truong",
  category: "septic",
  categoryLabel: "Hút hầm cầu",
  title: "Hút hầm cầu tại hiện trường: xe, ống và điều kiện tiếp cận",
  seoTitle: "Hút hầm cầu hiện trường Biên Hòa – MTX",
  dateModified: "2026-12-16",
  metaDescription:
    "Xe bồn đứng gần nhất có thể, ống kéo tới nắp hầm. Hẻm, sân chung, giờ ra vào ảnh hưởng việc hút thế nào — không cam kết hút mọi hẻm hay sạch 100%.",
  description:
    "Xe bồn, ống hút, sân nhà phố hay khu dân cư — những gì ảnh hưởng việc hút thực tế.",
  datePublished: "2026-12-02",
  cover: {
    src: media.septic.src,
    alt: media.septic.alt,
    width: media.septic.width,
    height: media.septic.height,
  },
  images: [
    {
      src: "/images/work-hien-truong.jpg",
      alt: "Hiện trường hút hầm cầu tại khu dân cư.",
      width: 2568,
      height: 1926,
    },
    {
      src: "/images/work-xe-bon-hong.jpg",
      alt: "Xe bồn hút hầm cầu Môi Trường Xanh.",
      width: 1750,
      height: 2460,
    },
  ],
  intro: [
    "Hút hầm không chỉ là “xe tới là hút”. Nắp ở sân hay trong WC, xe đỗ được chỗ nào, ống có tới nắp hay không — ba thứ đó quyết định cách làm. Ảnh trong bài là việc MTX đã làm: đưa ống xuống hầm, xe bồn, sân khu dân cư, không gắn tên tòa hay phường.",
    "Không cam kết hút sạch 100% hay vào được mọi hẻm trước khi xem mặt bằng. Khảo sát và thống nhất lịch trước khi hút.",
  ],
  sections: [
    {
      id: "xe-va-ong",
      heading: "Xe bồn và ống hút",
      level: 2,
      paragraphs: [
        "Xe đứng gần nhất có thể; ống nối từ xe xuống nắp. Hẻm hẹp hoặc sân trong phải kéo ống dài hơn. Chỗ đỗ và độ dài ống quyết định có làm được trong một lần hay không.",
        "Nắp cần mở được. Đã đổ bê tông kín mà chưa biết vị trí thì phải xác định nắp trước. Nhà chỉ giúp vị trí nắp đã biết — không tự đục nắp.",
      ],
    },
    {
      id: "tiep-can",
      heading: "Điều kiện tiếp cận cần nói trước",
      level: 2,
      paragraphs: [
        "Hẻm xe hơi hay xe máy, sân chung, tầng hầm, giờ ra vào — nói ngắn khi liên hệ. Ảnh lối vào (không cần mặt người) giúp ước lượng ống, không thay khảo sát.",
        "Giờ cấm xe, ban quản lý sân chung: nhà trao đổi trước. MTX không tự xin giấy ra vào hộ dân.",
      ],
    },
    {
      id: "trong-luc-hut",
      heading: "Trong lúc hút",
      level: 2,
      paragraphs: [
        "Tránh đứng sát miệng hầm. Có mùi; mở thoáng nếu được. Thời gian tùy dung tích và bùn, không có mốc “bao nhiêu phút xong” cho mọi hầm.",
      ],
    },
    {
      id: "sau-khi-hut",
      heading: "Sau khi hút",
      level: 2,
      paragraphs: [
        "Đậy nắp, dọn ống. Nhà đang trào thì kiểm tra nước thoát liên quan. Đầy lại sớm cần xem thêm ống hoặc thói quen xả — tư vấn khi khảo sát, không in lịch hút cố định.",
      ],
    },
  ],
  faqs: [
    {
      question: "Hẻm nhỏ có hút được không?",
      answer:
        "Tùy chỗ đỗ xe và chiều dài ống tới nắp. Mô tả hẻm; không cam kết trước khi xem thực tế.",
    },
    {
      question: "Hút xong có hết mùi ngay không?",
      answer:
        "Mùi thường giảm khi hầm không còn đầy. Không phải mọi mùi đều từ hầm. Không cam kết hết mùi 100%.",
    },
    {
      question: "Nhà cần dọn sân thế nào trước khi xe tới?",
      answer:
        "Dọn lối từ chỗ xe có thể đỗ tới nắp hầm: xe máy, chậu cây, đồ chắn ống. Không cần dọn cả nhà. Nắp hầm lộ được, không bị bịt kín.",
    },
  ],
  relatedSlugs: ["dau-hieu-ham-cau-day", "khi-nao-can-hut-ham-cau"],
  serviceLinks: [
    { href: "/hut-ham-cau-bien-hoa", label: "Dịch vụ hút hầm cầu Biên Hòa" },
  ],
  closing: {
    title: "Điều kiện hút tại hiện trường",
    body: "Xe đứng gần nhất có thể, ống kéo tới nắp. Hẻm hẹp, sân chung hay nắp trong WC đổi cách làm. Chưa xác định nắp, hoặc ống không tới, thì chưa hút được trong lần đó.",
  },
};
