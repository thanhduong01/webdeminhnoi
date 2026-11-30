export const SITE_CONFIG = {
  brandName: "Dê Minh Nội",
  tagline: "Tinh hoa Ẩm thực Cố Đô",
  hotlineRaw: "0372132328",
  hotlineDisplay: "0372.132.328",
  zaloUrl: "https://zalo.me/0372132328",
  email: "thanhduong3692@gmail.com",
  address: "48 ngách 63/173 Hoàng Hoa Thám, Ba Đình, Hà Nội",
  fanpageUrl: "https://www.facebook.com/deminhnoi",
  messengerUrl: "https://m.me/deminhnoi",
  websiteUrl: "https://deminhnoi.com/",
} as const;

export interface GiftSetTier {
  id: "S" | "M" | "L" | "XL";
  name: string;
  weightRange: string;
  unit: string;
  priceNoVat: string;
  priceWithVat: string;
  priceNoVatNumber: number;
  priceWithVatNumber: number;
  suitability: string;
  servingEstimate: string;
  recommended?: boolean;
}

export const GIFT_SET_TIERS: GiftSetTier[] = [
  {
    id: "S",
    name: "Đùi Dê Hun Khói size S",
    weightRange: "1,2 – 1,4 kg",
    unit: "Hộp",
    priceNoVat: "3.150.000đ",
    priceWithVat: "3.410.000đ",
    priceNoVatNumber: 3150000,
    priceWithVatNumber: 3410000,
    suitability: "Quà biếu gia đình nhỏ, người thân hoặc khách quý",
    servingEstimate: "Phù hợp 4–6 người thưởng thức",
  },
  {
    id: "M",
    name: "Đùi Dê Hun Khói size M",
    weightRange: "1,5 – 1,7 kg",
    unit: "Hộp",
    priceNoVat: "3.350.000đ",
    priceWithVat: "3.620.000đ",
    priceNoVatNumber: 3350000,
    priceWithVatNumber: 3620000,
    suitability: "Lựa chọn cân đối nhất cho quà biếu đối tác & tiếp khách",
    servingEstimate: "Phù hợp 6–8 người thưởng thức",
    recommended: true,
  },
  {
    id: "L",
    name: "Đùi Dê Hun Khói size L",
    weightRange: "1,9 – 2,1 kg",
    unit: "Hộp",
    priceNoVat: "4.050.000đ",
    priceWithVat: "4.380.000đ",
    priceNoVatNumber: 4050000,
    priceWithVatNumber: 4380000,
    suitability: "Quà biếu đối tác VIP, lãnh đạo và tiệc sum họp lớn",
    servingEstimate: "Phù hợp 8–10 người thưởng thức",
  },
  {
    id: "XL",
    name: "Đùi Dê Hun Khói size XL",
    weightRange: "2,2 – 2,4 kg",
    unit: "Hộp",
    priceNoVat: "4.350.000đ",
    priceWithVat: "4.700.000đ",
    priceNoVatNumber: 4350000,
    priceWithVatNumber: 4700000,
    suitability: "Set đại lễ bề thế dành cho đối tác chiến lược & đại tiệc",
    servingEstimate: "Phù hợp 10–12 người thưởng thức",
  },
];

export const WEIGHT_SKU = {
  title: "Đùi Dê Hun Khói Nguyên Chiếc (Bán Theo Cân)",
  subtitle: "Dành cho gia đình thưởng thức & liên hoan bàn tiệc",
  pricePerKg: "1.800.000đ",
  unitLabel: "/ kg",
  vatNote: "Đã bao gồm VAT",
  bonusNote: "Tặng kèm chai sốt chấm tương nếp đặc trưng",
  exclusionNote: "Không bao gồm hộp quà biếu và bộ phụ kiện (khay gỗ, dụng cụ cắt thịt)",
} as const;

export const GIFT_BOX_COMPONENTS = [
  {
    title: "Đùi dê hun khói nguyên chiếc",
    detail: "Đóng gói hút chân không chuẩn vệ sinh, giữ trọn hương khói gỗ sồi tự nhiên.",
  },
  {
    title: "Hộp quà hai lớp đỏ son",
    detail: "Thiết kế hộp hai lớp chỉn chu kèm quai xách trang nhã, lịch sự khi trao tặng.",
  },
  {
    title: "Khay đựng đùi dê hun khói chuyên dụng",
    detail: "Giữ cố định đùi vững chắc để gia chủ dễ dàng thái lát mỏng tại bàn.",
  },
  {
    title: "Bộ dụng cụ cắt thịt",
    detail: "Đóng hộp riêng đồng bộ, giúp thao tác thái lát mỏng kèm da gọn đẹp.",
  },
  {
    title: "Lọ sốt đậu tương chấm kèm",
    detail: "Vị tương đậm đà cân bằng mùi khói gỗ sồi dịu nhẹ, tôn độ ngọt tự nhiên của thịt.",
  },
] as const;

export const GIFT_ACCESSORY_SHOWCASE = [
  {
    id: "inner-box",
    slotCode: "IMG-PK-01",
    title: "Hộp trong họa tiết Cố Đô",
    subtitle: "Sắc đỏ son đặc trưng",
    description: "Hộp cứng bảo vệ đùi dê bên trong với họa tiết kiến trúc di sản Cố Đô tinh tế.",
    image: "/images/gift-box-closed.jpg",
  },
  {
    id: "outer-box",
    slotCode: "IMG-PK-02",
    title: "Hộp ngoài đỏ rượu có quai xách",
    subtitle: "Lịch lãm khi trao tận tay",
    description: "Thiết kế hộp hai lớp vững chãi kèm quai xách tiện lợi cho quà biếu doanh nghiệp.",
    image: "/images/gift-box-burgundy.jpg",
  },
  {
    id: "wood-tray",
    slotCode: "IMG-PK-03",
    title: "Khay đựng đùi dê hun khói",
    subtitle: "Cố định đùi vững chắc",
    description: "Khay gỗ thiết kế riêng vừa vặn phần xương ống, giúp thái lát dễ dàng ngay tại bàn.",
    image: "/images/accessory-tray.jpg",
  },
  {
    id: "knife-kit",
    slotCode: "IMG-PK-04",
    title: "Bộ dụng cụ cắt thịt",
    subtitle: "Đóng hộp riêng đồng bộ",
    description: "Lưỡi sắc gọn giúp từng lát thịt dê hun khói mỏng đều, giữ trọn phần da giòn thơm.",
    image: "/images/accessory-knife.jpg",
  },
  {
    id: "soy-sauce",
    slotCode: "IMG-PK-05",
    title: "Lọ sốt đậu tương chấm kèm",
    subtitle: "Vị chấm đặc trưng đi kèm bộ quà",
    description: "Lọ sốt đậu tương đậm đà giúp tôn trọn vị ngọt tự nhiên và hương khói gỗ sồi của thịt dê.",
    image: "/images/dipping-sauce.jpg",
  },
] as const;

export const CERTIFICATIONS = [
  {
    id: "iso",
    slotCode: "IMG-CN-01",
    code: "ISO 22000:2018",
    number: "Số hiệu: NACERT. 202540280",
    period: "Hiệu lực: 13/11/2025 – 13/11/2028",
    scope:
      "Hệ thống quản lý an toàn thực phẩm trong sơ chế, chế biến, bảo quản và kinh doanh sản phẩm từ dê.",
    image: "/images/cert-iso-22000.jpg" as string | null,
  },
  {
    id: "attp",
    slotCode: "IMG-CN-02",
    code: "Chứng Nhận An Toàn Thực Phẩm",
    number: "Số cấp: 09/2025/ATTP-NB",
    period: "Hiệu lực đến: 27/06/2028",
    scope:
      "Cơ sở đủ điều kiện an toàn thực phẩm để sản xuất các sản phẩm từ thịt dê hun khói và kinh doanh thịt dê tươi.",
    image: "/images/cert-attp.jpg" as string | null,
  },
  {
    id: "ocop",
    slotCode: "IMG-CN-03",
    code: "Chứng Nhận OCOP 3 Sao",
    number: "Quyết định số: 1882/QĐ-UBND (18/12/2025)",
    period: "Giá trị 36 tháng kể từ ngày cấp",
    scope:
      "Sản phẩm Đùi dê hun khói của Công ty TNHH Minh Nội đạt phân hạng chất lượng OCOP 3 Sao cấp tỉnh năm 2025.",
    image: "/images/cert-ocop-3sao.jpg" as string | null,
  },
  {
    id: "top10",
    slotCode: "IMG-CN-04",
    code: "Top 10 Thương Hiệu Uy Tín 2025",
    number: "Quyết định số: 22/QĐ-BTC (10/10/2025)",
    period: "Thương hiệu Uy tín Hàng đầu Việt Nam 2025",
    scope:
      "Ghi nhận uy tín thương hiệu Dê Minh Nội thuộc Công ty TNHH Minh Nội trên thị trường Việt Nam.",
    image: "/images/cert-top10-2025.jpg" as string | null,
  },
] as const;
