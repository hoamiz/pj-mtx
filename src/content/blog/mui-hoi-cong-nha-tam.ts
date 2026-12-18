import type { BlogPost } from "@/content/blog/types";
import { media } from "@/content/media";

export const muiHoiCongNhaTam: BlogPost = {
  slug: "mui-hoi-cong-nha-tam",
  category: "drain",
  categoryLabel: "Thông cống",
  title: "Mùi hôi cống nhà tắm: phân biệt miệng thoát, tắc tóc và hầm đầy",
  seoTitle: "Mùi hôi cống nhà tắm – MTX Biên Hòa",
  dateModified: "2026-12-16",
  metaDescription:
    "Mùi hôi nhà tắm có thể do phễu bẩn, ống chữ U khô hoặc hầm đầy. Cách thử an toàn tại nhà và lúc nào nên gọi thợ, không tự mở hầm.",
  description:
    "Vì sao nhà tắm có mùi cống, việc nên làm trước, và khi nào đừng tự mở nắp hầm.",
  datePublished: "2026-12-16",
  cover: {
    src: media.blogMuiHoiTam.src,
    alt: media.blogMuiHoiTam.alt,
    width: media.blogMuiHoiTam.width,
    height: media.blogMuiHoiTam.height,
  },
  intro: [
    "Lau sàn xong nhà tắm vẫn thoảng mùi cống. Nhiều người nghĩ ngay đến hầm đầy, nhưng phễu tóc bẩn hay ống chữ U dưới sàn bị khô cũng bốc mùi. Phân biệt được thì biết việc nào làm tại nhà, việc nào cần xem tận nơi.",
    "Đừng mở nắp hầm, đừng đổ hóa chất mạnh. Mùi kéo dài kèm bồn cầu chậm hoặc nước trào thì nên mô tả hết triệu chứng khi liên hệ, để chọn đúng hướng: thông ống hay hút hầm.",
  ],
  sections: [
    {
      id: "ba-nguon-mui-thuong-gap",
      heading: "Ba nguồn mùi thường gặp ở nhà tắm",
      level: 2,
      paragraphs: [
        "Phễu bẩn: tóc, xà phòng, nước đọng trên lưới. Mùi sát sàn, thường giảm sau khi rửa lưới. Ống chữ U (siphon) khô: phòng ít tắm, nước trong ống bốc hơi, khí từ đường ống lên. Xả vòi vào phễu vài lần đôi khi hết.",
        "Hầm gần đầy hoặc tắc sâu hơn: mùi cả ngày, bồn cầu ục, nhiều chỗ thoát chậm, có khi trào. Chỉ một mình mùi nhà tắm chưa đủ để kết luận hầm. Ghi thêm bồn cầu và sàn ướt hay không.",
      ],
    },
    {
      id: "viec-nha-an-toan",
      heading: "Việc nhà làm được một cách an toàn",
      level: 2,
      paragraphs: [
        "Nhấc lưới, lấy tóc, rửa phễu bằng nước máy. Xả vòi vào miệng thoát cho ống chữ U có nước. Mở cửa cho thoáng. Không chọc que sắc, không đổ nước sôi hay chai thông cống.",
        "Phòng tắm ít dùng — phòng khách thuê trống — cứ vài ngày xả nước vào phễu cho siphon khỏi khô. Cách này không thông được ống đã tắc.",
      ],
      bullets: [
        "Rửa lưới và miệng phễu; tóc bỏ thùng rác, đừng xả bồn cầu.",
        "Xả nước vào phễu nếu phòng ít dùng.",
        "Không mở nắp hầm, không đổ hóa chất.",
        "Mùi vẫn nặng sau khi lưới sạch: nên nhờ xem hiện trường.",
      ],
    },
    {
      id: "khi-nao-nghi-ham-day",
      heading: "Khi nào nên nghĩ đến hầm đầy chứ không chỉ phễu",
      level: 2,
      paragraphs: [
        "Bồn cầu xuống chậm, ục khi tắm, nước đục dâng phễu, mùi cả nhà vệ sinh chứ không chỉ sát sàn. Nhà trọ nhiều phòng cùng mùi. Lúc đó cần xem hầm hoặc ống chung, không kết luận qua một tin nhắn.",
        "Mùi nhà tắm không đương nhiên là hầm đầy. Có bài riêng về dấu hiệu hầm nếu bạn đang để ý bồn cầu.",
      ],
    },
    {
      id: "gioi-han-tu-lam",
      heading: "Giới hạn của việc tự làm",
      level: 2,
      paragraphs: [
        "Rửa lưới và xả nước chỉ đỡ mùi nông. Ống ngang bẩn, thông hơi kém, hoặc hầm gần đầy thì rửa phễu không hết. Đừng khoan hay đục sàn vì mùi.",
        "Thông ống xong cũng không phải lúc nào hết mùi. Nguồn có thể từ hầm, từ ống, hoặc từ thói quen dùng phòng.",
      ],
    },
    {
      id: "khi-nao-lien-he-mtx",
      heading: "Khi nào nên liên hệ MTX",
      level: 2,
      paragraphs: [
        "Lưới đã sạch mà mùi vẫn nặng, hoặc kèm thoát chậm, trào, nghi hầm — lúc đó nên gọi. MTX làm thông cống và hút hầm cầu tại Biên Hòa; việc nào làm thì chốt sau khi xem nhà.",
        "Nói mùi chỉ nhà tắm hay cả nhà, lưới đã rửa chưa, bồn cầu có chậm không. Chi phí theo việc thực tế.",
      ],
    },
  ],
  faqs: [
    {
      question: "Xả nước vào phễu hết mùi luôn không?",
      answer:
        "Có thể giảm nếu ống chữ U đang khô. Tóc bẩn, tắc ống hoặc hầm đầy thì không hết. Xả nước là bước thử nhẹ, không thay việc xem hiện trường.",
    },
    {
      question: "Mùi hôi nhà tắm có phải lúc nào cũng hút hầm?",
      answer:
        "Không. Nhiều nhà chỉ cần vệ sinh phễu hoặc thông đoạn ống nông. Hút hầm khi xem nhà cho thấy hầm đúng là nguồn.",
    },
    {
      question: "Mùi chỉ lúc tắm xong rồi hết thì sao?",
      answer:
        "Thường nghiêng về phễu hoặc ống nông hơn là hầm đầy. Rửa lưới, xả nước vào phễu, theo dõi vài ngày. Kéo dài cả ngày hoặc kèm bồn cầu chậm thì nên mô tả đủ khi liên hệ.",
    },
  ],
  relatedSlugs: [
    "luoi-chan-toc-nha-tam-han-che-nghet-cong",
    "dau-hieu-ham-cau-day",
    "dau-hieu-cong-thoat-nuoc-bi-nghet",
  ],
  serviceLinks: [
    { href: "/thong-cong-bien-hoa", label: "Dịch vụ thông cống Biên Hòa" },
    { href: "/hut-ham-cau-bien-hoa", label: "Dịch vụ hút hầm cầu Biên Hòa" },
  ],
  closing: {
    title: "Bước tiếp theo",
    body: "Đã rửa lưới và xả nước vào phễu mà mùi vẫn nặng thì đừng mở hầm. Liên hệ MTX qua Zalo hoặc điện thoại, nói rõ bồn cầu có chậm hay không.",
  },
};
