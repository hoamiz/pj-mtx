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
    "Hút hầm cầu cần xe bồn, ống xuống nắp hầm và lối tiếp cận. MTX khảo sát tại Biên Hòa, không cam kết hút mọi hẻm hay “hút sạch 100%”.",
  description:
    "Xe bồn, ống hút, sân chung cư hoặc nhà phố — những gì ảnh hưởng việc hút hầm thực tế.",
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
    "Hút hầm cầu tại hiện trường phụ thuộc nắp hầm ở đâu, xe vào được không, và ống có đủ để tới nắp. Ảnh trong bài là việc MTX đã thực hiện: đưa ống xuống hầm, xe bồn, sân khu dân cư — không gắn tên tòa nhà hay phường.",
    "MTX không cam kết “hút sạch 100%” hay vào được mọi hẻm trước khi xem mặt bằng. Khảo sát và thống nhất lịch trước khi hút.",
  ],
  sections: [
    {
      id: "xe-va-ong",
      heading: "Xe bồn và ống hút",
      level: 2,
      paragraphs: [
        "Xe bồn đứng gần nhất có thể; ống nối từ xe xuống nắp hầm. Hẻm hẹp hoặc sân trong có thể phải kéo ống dài hơn. Độ dài ống và chỗ đỗ xe quyết định có làm được trong một lần hay không.",
        "Nắp hầm cần mở được, không bị đổ bê tông kín nếu chưa xác định vị trí. Nhà nên chỉ giúp MTX vị trí nắp đã biết.",
      ],
    },
    {
      id: "tiep-can",
      heading: "Điều kiện tiếp cận cần nói trước",
      level: 2,
      paragraphs: [
        "Hẻm xe hơi, xe máy, sân chung, tầng hầm, giờ ra vào — mô tả ngắn khi liên hệ. Ảnh lối vào (không cần hiện mặt người) giúp MTX ước lượng ống, không thay khảo sát.",
        "Giờ cấm xe hoặc ban quản lý sân chung cần nhà trao đổi trước. MTX không tự xin giấy ra vào hộ dân.",
      ],
    },
    {
      id: "trong-luc-hut",
      heading: "Trong lúc hút",
      level: 2,
      paragraphs: [
        "Người nhà tránh đứng sát miệng hầm. Việc hút có mùi; mở thoáng nếu được. Thời gian tùy dung tích và tình trạng bùn, không có mốc “15 phút xong” cho mọi hầm.",
      ],
    },
    {
      id: "sau-khi-hut",
      heading: "Sau khi hút",
      level: 2,
      paragraphs: [
        "Đậy nắp, dọn ống, kiểm tra nước thoát liên quan nếu nhà đang trào. Dấu hiệu đầy lại sớm cần xem thêm ống hoặc thói quen xả — MTX tư vấn khi khảo sát, không in lịch hút cố định.",
      ],
    },
  ],
  faqs: [
    {
      question: "Hẻm nhỏ có hút được không?",
      answer:
        "Tùy chỗ đỗ xe và chiều dài ống tới nắp hầm. Cần mô tả hẻm; MTX không cam kết trước khi xem thực tế.",
    },
    {
      question: "Hút xong có hết mùi ngay không?",
      answer:
        "Mùi thường giảm khi hầm không còn đầy, nhưng không phải mọi mùi nguồn từ hầm. MTX không cam kết hết mùi 100%.",
    },
    {
      question: "MTX hút hầm ở đâu?",
      answer:
        "Biên Hòa, Đồng Nai. Liên hệ Zalo hoặc điện thoại MTX.",
    },
  ],
  relatedSlugs: ["dau-hieu-ham-cau-day", "khi-nao-can-hut-ham-cau"],
  serviceLinks: [
    { href: "/hut-ham-cau-bien-hoa", label: "Dịch vụ hút hầm cầu Biên Hòa" },
  ],
  closing: {
    title: "Bước tiếp theo",
    body: "Nêu vị trí nắp hầm và lối xe, rồi liên hệ MTX qua Zalo hoặc điện thoại để được tư vấn hút hầm cầu tại Biên Hòa.",
  },
};
