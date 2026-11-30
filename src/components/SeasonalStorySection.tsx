"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Building2, Gift, UtensilsCrossed } from "lucide-react";
import { ScrollProgressRiverDivider } from "./HeritageMotifs";
import { SectionSpecialtyBackdrop } from "./HeritageVectors";
import { RevealBlock, RevealMask, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const AUDIENCE_PILLARS = [
  {
    icon: Building2,
    tag: "Doanh nghiệp & Đối tác (B2B)",
    title: "Khác biệt trang trọng, đủ thông tin trình duyệt",
    points: [
      "Thoát khỏi lối mòn giỏ quà bánh kẹo quen thuộc trong dịp Tết Đinh Mùi 2027.",
      "Đầy đủ bảng giá 4 size S/M/L/XL, quy cách chi tiết và xuất hóa đơn VAT minh bạch.",
      "Hình thức hộp quà hai lớp đỏ son trang trọng, lịch lãm khi trao tận tay.",
    ],
  },
  {
    icon: Gift,
    tag: "Quà biếu gia đình & Khách quý",
    title: "Món quà nhìn thấy ngay giá trị thật bên trong",
    points: [
      "Tặng phẩm nguyên chiếc từ dê tai bé, mở hộp là trọn bộ khay gỗ, dao cắt và tương chấm.",
      "Đem lại trải nghiệm thưởng thức cùng gia đình thay vì chỉ trưng bày trên kệ.",
      "Dấu ấn chu kỳ 12 năm năm Mùi (2015 – 2027 – 2039) tinh tế, không phô trương.",
    ],
  },
  {
    icon: UtensilsCrossed,
    tag: "Thưởng thức sum họp tại gia",
    title: "Tâm điểm ẩm thực cho mâm tiệc cuối năm",
    points: [
      "Lựa chọn đùi nguyên chiếc bán theo cân 1.800.000đ/kg (đã gồm VAT, tặng sốt chấm).",
      "Thớ thịt hồng đào săn chắc, vị đậm vừa phải hòa quyện mùi khói gỗ sồi thanh dịu.",
      "Được tư vấn viên hướng dẫn trực tiếp cách thái lát và bảo quản giữ trọn vị ngon.",
    ],
  },
];

export function SeasonalStorySection() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start 90%", "center 52%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 85, damping: 24 });

  const imgScale = useTransform(smooth, [0, 1], [0.94, 1]);
  const imgY = useTransform(smooth, [0, 1], [36, 0]);
  const cycleArcProgress = useTransform(smooth, [0.1, 0.95], [0, 1]);

  return (
    <section
      id="tet-dinh-mui"
      className="relative z-10 -mt-6 overflow-hidden rounded-t-[28px] sm:rounded-t-[32px] heritage-ivory-pattern py-10 sm:py-20 shadow-[0_-22px_50px_-24px_rgba(30,20,18,0.14)]"
    >
      <SectionSpecialtyBackdrop goatSide="right" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={visualRef} className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Ảnh bộ quà sạch đẹp, tràn thoáng không chấm đè và không ảnh nhỏ ở góc */}
          <div className="lg:col-span-6">
            <motion.div
              style={{ scale: imgScale, y: imgY }}
              className="overflow-hidden rounded-3xl shadow-[0_28px_64px_-24px_rgba(30,20,18,0.24)]"
            >
              <div className="aspect-[3/2] overflow-hidden bg-[#1E1412]">
                <img
                  src="/images/gift-collection.jpg"
                  alt="Trọn bộ hộp quà Đùi dê hun khói Minh Nội gồm hộp, khay đựng đùi, dụng cụ cắt thịt và tương chấm"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
            <p className="mt-3 text-center text-xs text-[#5A4B44] sm:text-left">
              Trọn bộ quà biếu Minh Nội với hộp hai lớp đỏ son, khay đựng đùi, dụng cụ cắt thịt và
              tương nếp sạch
            </p>
          </div>

          {/* Câu chuyện Seasonal + Vòng cung chu kỳ 12 năm tự vẽ theo cuộn */}
          <div className="lg:col-span-6">
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8B151B] uppercase">
                Mùa Lễ Hội 2026 – Tết Đinh Mùi 2027
              </p>
            </RevealBlock>
            <RevealMask delay={0.08} className="mt-3">
              <h2 className="text-2xl font-bold leading-[1.26] tracking-tight text-[#1E1412] sm:text-4xl sm:leading-[1.22]">
                Tết Đinh Mùi — Quà biếu mang dấu ấn năm Dê
              </h2>
            </RevealMask>

            {/* Vector vòng cung chu kỳ 12 năm tự vẽ khi cuộn — không đóng khung cứng */}
            <div className="mt-6 py-2">
              <svg viewBox="0 0 460 76" fill="none" className="w-full h-auto">
                <path
                  d="M 40 50 Q 230 2, 420 50"
                  stroke="#E3D7C3"
                  strokeWidth="1.6"
                  strokeDasharray="4 5"
                />
                <motion.path
                  d="M 40 50 Q 230 2, 420 50"
                  stroke="#8B151B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{ pathLength: cycleArcProgress }}
                />
                <circle cx="40" cy="50" r="5" fill="#F3EBDC" stroke="#C98A00" strokeWidth="1.5" />
                <text x="40" y="70" textAnchor="middle" fill="#5A4B44" fontSize="11" fontWeight="600">
                  2015 • Ất Mùi
                </text>

                <motion.circle
                  cx="230"
                  cy="26"
                  r="12"
                  fill="#E5A800"
                  fillOpacity="0.22"
                  animate={{ scale: [1, 1.38, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "230px 26px" }}
                />
                <circle cx="230" cy="26" r="6" fill="#8B151B" stroke="#FAF6EE" strokeWidth="2" />
                <text x="230" y="56" textAnchor="middle" fill="#8B151B" fontSize="13" fontWeight="800">
                  2027 • Đinh Mùi
                </text>

                <circle cx="420" cy="50" r="5" fill="#F3EBDC" stroke="#C98A00" strokeWidth="1.5" />
                <text x="420" y="70" textAnchor="middle" fill="#5A4B44" fontSize="11" fontWeight="600">
                  2039 • Kỷ Mùi
                </text>
              </svg>
            </div>

            <RevealBlock delay={0.16}>
              <p className="mt-3 text-base leading-relaxed text-[#5A4B44]">
                Mười hai năm mới trở lại một năm Mùi. Thay vì những món quà quen mặt dễ bị lãng
                quên,{" "}
                <strong className="font-semibold text-[#1E1412]">
                  Đùi dê hun khói nguyên chiếc Minh Nội
                </strong>{" "}
                mang đến một lựa chọn đặc sản Cố Đô đúng dịp, vừa giữ sự trang trọng cần có trước
                đối tác am hiểu ẩm thực, vừa gắn kết trọn vẹn không khí sum họp gia đình.
              </p>

              <blockquote className="mt-6 border-l-2 border-[#8B151B] pl-5 py-1 text-sm font-medium italic text-[#1E1412]">
                “Khác biệt đúng dịp – Trao gửi chân tình. Một ý tưởng quà biếu chỉn chu từ hình
                thức đến giá trị thưởng thức thật bên trong.”
              </blockquote>
            </RevealBlock>
          </div>
        </div>

        {/* Đường nét SVG tự vẽ theo tiến độ cuộn */}
        <ScrollProgressRiverDivider className="my-8 sm:my-14" />

        {/* 3 nhóm nhu cầu thật — bố cục editorial mở, không đóng hộp cứng */}
        <StaggerGroup className="grid gap-7 sm:gap-10 lg:grid-cols-3 lg:gap-12">
          {AUDIENCE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.tag}>
                <div className="flex h-full flex-col border-t border-[#D8C39E] pt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#8B151B] uppercase">
                      {item.tag}
                    </span>
                    <Icon className="h-5 w-5 text-[#B57C00]" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#1E1412]">{item.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5A4B44]">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C98A00]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
