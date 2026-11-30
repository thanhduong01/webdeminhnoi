"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { FloatingHeritageElements, SectionSpecialtyBackdrop } from "./HeritageVectors";
import { LUXURY_EASE, RevealBlock, RevealMask } from "./MotionPrimitives";

interface CraftStep {
  step: string;
  slotCode: string;
  label: string;
  title: string;
  description: string;
  highlight: string;
  image: string;
  alt: string;
  vectorType: "goat" | "marinade" | "massage" | "smoke" | "seal";
}

const PROCESS_STEPS: CraftStep[] = [
  {
    step: "01",
    slotCode: "IMG-QT-01",
    label: "Nguyên liệu đầu vào",
    title: "Tuyển chọn đùi dê tai bé",
    description:
      "Chỉ lựa chọn những chiếc đùi dê tai bé săn chắc, đồng đều về kích cỡ. Từng chiếc đùi được kiểm tra kỹ ngoại quan và sơ chế sạch trước khi đưa vào dây chuyền.",
    highlight: "Kiểm soát chất lượng nguyên liệu ngay từ khâu tiếp nhận",
    image: "/images/craft-raw-prep.jpg",
    alt: "Kiểm tra nguyên liệu đùi dê tai bé tại xưởng Dê Minh Nội",
    vectorType: "goat",
  },
  {
    step: "02",
    slotCode: "IMG-QT-02",
    label: "Tẩm ướp gia vị",
    title: "Hệ thống máy tẩm gia vị khép kín",
    description:
      "Gia vị được đưa sâu đều vào bên trong từng thớ thịt bằng thiết bị inox chuyên dụng trong khu chế biến đạt chuẩn an toàn thực phẩm.",
    highlight: "Đưa gia vị vào sâu từng thớ thịt đồng đều và vệ sinh",
    image: "/images/craft-marinade.jpg",
    alt: "Vận hành máy tẩm gia vị tại xưởng chế biến Dê Minh Nội",
    vectorType: "marinade",
  },
  {
    step: "03",
    slotCode: "IMG-QT-03",
    label: "Mát-xa thấm vị",
    title: "Mát-xa giúp gia vị thẩm thấu toàn bộ vào bên trong",
    description:
      "Sau khi tẩm ướp, đùi dê bước vào công đoạn mát-xa chuyên biệt để gia vị ngấm sâu và lan tỏa đều từ lớp da tới sát phần lõi thịt, giữ cấu trúc thịt mềm mọng tự nhiên.",
    highlight: "Gia vị thấm đều sâu bên trong, không bị mặn gắt bên ngoài",
    image: "/images/craft-massage.jpg",
    alt: "Thiết bị mát-xa thấm gia vị tại xưởng Dê Minh Nội",
    vectorType: "massage",
  },
  {
    step: "04",
    slotCode: "IMG-QT-04",
    label: "Hun khói tự nhiên",
    title: "Hun khói bằng gỗ sồi chuyên dùng cho thực phẩm",
    description:
      "Sử dụng gỗ sồi chuyên dùng cho thực phẩm giúp đùi dê dậy hương khói dịu nhẹ, tạo lớp da màu nâu hổ phách óng ả và giữ độ ngọt thịt đặc trưng.",
    highlight: "Hương khói gỗ sồi thanh dịu, lớp da nâu hổ phách tự nhiên",
    image: "/images/smoked-leg-rack.jpg",
    alt: "Đùi dê hun khói bằng gỗ sồi trên giá inox tại xưởng Minh Nội",
    vectorType: "smoke",
  },
  {
    step: "05",
    slotCode: "IMG-QT-05",
    label: "Thành phẩm & Đóng gói",
    title: "Kiểm soát chất lượng & Hút chân không",
    description:
      "Từng chiếc đùi sau hun khói được kiểm tra chất lượng đồng đều rồi đóng gói hút chân không kín trước khi bảo quản lạnh, giữ trọn hương vị khi đến tay khách hàng.",
    highlight: "Đóng gói hút chân không kín, tiện bảo quản và biếu tặng",
    image: "/images/craft-vacuum.jpg",
    alt: "Đóng gói hút chân không đùi dê hun khói nguyên chiếc tại xưởng",
    vectorType: "seal",
  },
];

function StepVectorEmblem({ type }: { type: CraftStep["vectorType"] }) {
  if (type === "goat") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 shrink-0">
        <circle cx="40" cy="40" r="36" fill="#E5A800" fillOpacity="0.14" />
        <motion.path
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: LUXURY_EASE }}
          d="M16 54 L30 34 L40 44 L52 26 L64 54"
          stroke="#8B151B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.circle
          cx="56"
          cy="24"
          r="5"
          fill="#E5A800"
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "56px 24px" }}
        />
      </svg>
    );
  }

  if (type === "marinade") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 shrink-0">
        <circle cx="40" cy="40" r="36" fill="#8B151B" fillOpacity="0.08" />
        {[24, 38, 52].map((y, idx) => (
          <motion.path
            key={y}
            d={`M18 ${y} Q30 ${y - 7}, 40 ${y} T62 ${y}`}
            stroke={idx === 1 ? "#8B151B" : "#C98A00"}
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: idx * 0.14, ease: LUXURY_EASE }}
          />
        ))}
      </svg>
    );
  }

  if (type === "massage") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 shrink-0">
        <circle cx="40" cy="40" r="36" fill="#E5A800" fillOpacity="0.14" />
        {/* Vòng xoay nhịp nhàng biểu trưng công đoạn mát-xa thấm vị */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "40px 40px" }}
        >
          <path
            d="M40 16 A24 24 0 0 1 62 31"
            stroke="#8B151B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M40 64 A24 24 0 0 1 18 49"
            stroke="#C98A00"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>
        <motion.circle
          cx="40"
          cy="40"
          r="9"
          stroke="#8B151B"
          strokeWidth="1.6"
          animate={{ scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "40px 40px" }}
        />
        <circle cx="40" cy="40" r="3" fill="#C98A00" />
      </svg>
    );
  }

  if (type === "smoke") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 shrink-0">
        <circle cx="40" cy="40" r="36" fill="#E5A800" fillOpacity="0.14" />
        <motion.path
          d="M28 58 C22 46, 36 40, 28 28 C24 22, 30 18, 32 16"
          stroke="#8B151B"
          strokeWidth="1.7"
          strokeLinecap="round"
          animate={{ y: [2, -3, 2], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M42 60 C36 48, 50 40, 42 26 C38 20, 44 16, 46 14"
          stroke="#C98A00"
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={{ y: [3, -4, 3], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 4, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M54 56 C49 47, 60 40, 54 30"
          stroke="#8B151B"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{ y: [2, -3, 2], opacity: [0.45, 0.95, 0.45] }}
          transition={{ duration: 3.1, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 shrink-0">
      <circle cx="40" cy="40" r="36" fill="#8B151B" fillOpacity="0.08" />
      <motion.path
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: LUXURY_EASE }}
        d="M40 16 L58 24 V42 C58 53 49 60 40 64 C31 60 22 53 22 42 V24 L40 16 Z"
        stroke="#8B151B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <motion.path
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, delay: 0.35, ease: LUXURY_EASE }}
        d="M32 40 L38 46 L50 33"
        stroke="#C98A00"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WindingStepChapter({ item, index }: { item: CraftStep; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 92%", "center 55%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const isEven = index % 2 === 0;
  const imgX = useTransform(smooth, [0, 1], [isEven ? -44 : 44, 0]);
  const imgScale = useTransform(smooth, [0, 1], [0.94, 1]);
  const textX = useTransform(smooth, [0, 1], [isEven ? 40 : -40, 0]);
  const opacity = useTransform(smooth, [0, 0.85], [0.15, 1]);

  return (
    <div
      ref={rowRef}
      className="relative grid items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12 py-5 sm:py-10"
    >
      {/* Nút mốc số trên đường cong giữa (desktop) */}
      <div className="pointer-events-none hidden lg:flex absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <motion.div
          style={{ scale: imgScale }}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF6EE] text-sm font-extrabold text-[#8B151B] shadow-[0_10px_28px_-8px_rgba(139,21,27,0.3)] ring-2 ring-[#C98A00]/60 tabular-nums"
        >
          {item.step}
        </motion.div>
      </div>

      {/* Ảnh xưởng không đóng khung cứng — tỷ lệ 4:4.5 tôn trọn bố cục dọc */}
      <motion.div
        style={{ x: imgX, scale: imgScale, opacity }}
        className={`lg:col-span-5 ${isEven ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:col-start-8 lg:pl-4"}`}
      >
        <div className="group relative mx-auto max-w-md aspect-[4/4.5] overflow-hidden rounded-3xl bg-[#1E1412] shadow-[0_24px_54px_-22px_rgba(30,20,18,0.26)]">
          <img
            src={item.image}
            alt={item.alt}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span className="lg:hidden absolute top-3 left-3 rounded-full bg-[#FAF6EE]/95 px-3 py-1 text-xs font-extrabold text-[#8B151B] tabular-nums shadow-sm">
            {item.step}
          </span>
        </div>
      </motion.div>

      {/* Cột nội dung + Vector biểu tượng động */}
      <motion.div
        style={{ x: textX, opacity }}
        className={`lg:col-span-5 ${
          isEven ? "lg:order-2 lg:col-start-8 lg:pl-4" : "lg:order-1 lg:pr-4 lg:text-right"
        }`}
      >
        <div className={`flex items-center gap-4 ${isEven ? "" : "lg:flex-row-reverse"}`}>
          <StepVectorEmblem type={item.vectorType} />
          <div>
            <span className="block text-[11px] font-bold tracking-[0.14em] text-[#B57C00] uppercase">
              Công đoạn {item.step} • {item.label}
            </span>
            <h3 className="mt-1 text-xl font-bold text-[#1E1412] sm:text-2xl">{item.title}</h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#5A4B44] sm:text-base">
          {item.description}
        </p>

        <div
          className={`mt-4 inline-flex items-center gap-2 rounded-full bg-[#FAF6EE]/90 px-4 py-1.5 text-xs font-semibold text-[#8B151B] shadow-sm ${
            isEven ? "" : "lg:flex-row-reverse"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#C98A00]" />
          <span>{item.highlight}</span>
        </div>
      </motion.div>
    </div>
  );
}

export function CraftsmanshipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeyRef,
    offset: ["start 75%", "end 65%"],
  });
  const smoothJourney = useSpring(journeyProgress, { stiffness: 75, damping: 24 });
  const ribbonPathLength = useTransform(smoothJourney, [0, 1], [0, 1]);

  const { scrollYProgress: finaleProgress } = useScroll({
    target: finaleRef,
    offset: ["start 90%", "center 60%"],
  });
  const smoothFinale = useSpring(finaleProgress, { stiffness: 85, damping: 24 });
  const finaleLeftX = useTransform(smoothFinale, [0, 1], [-36, 0]);
  const finaleRightX = useTransform(smoothFinale, [0, 1], [36, 0]);

  return (
    <section
      id="quy-trinh"
      ref={sectionRef}
      className="relative z-20 -mt-5 sm:-mt-6 overflow-hidden rounded-t-[28px] sm:rounded-t-[32px] heritage-brocade py-10 sm:py-20 shadow-[0_-20px_48px_-24px_rgba(30,20,18,0.12)]"
    >
      {/* Phông nền dê núi, núi đá vôi trùng điệp và họa tiết đặc sản bay theo cuộn */}
      <SectionSpecialtyBackdrop goatSide="both" scrollYProgress={sectionProgress} />
      <FloatingHeritageElements scrollYProgress={sectionProgress} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8B151B] uppercase">
                Hành trình 5 công đoạn tại xưởng
              </p>
            </RevealBlock>
            <RevealMask delay={0.08} className="mt-2.5">
              <h2 className="text-2xl font-bold leading-[1.26] tracking-tight text-[#1E1412] sm:text-4xl sm:leading-[1.22]">
                Giá trị được chứng minh qua từng công đoạn thật
              </h2>
            </RevealMask>
          </div>
          <RevealBlock delay={0.12}>
            <p className="max-w-md text-sm leading-relaxed text-[#5A4B44]">
              Từ tuyển chọn dê tai bé, tẩm ướp, mát-xa thấm vị đến hun khói gỗ sồi chuyên dùng cho
              thực phẩm và hút chân không khép kín.
            </p>
          </RevealBlock>
        </div>

        {/* Hành trình 5 bước quanh dải lụa SVG uốn lượn tự vẽ theo cuộn */}
        <div ref={journeyRef} className="relative mt-6 sm:mt-12">
          <div
            className="pointer-events-none hidden lg:block absolute inset-y-4 left-1/2 -translate-x-1/2 w-40 z-0"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 160 1500"
              fill="none"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="coDoRibbonGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B151B" />
                  <stop offset="50%" stopColor="#C98A00" />
                  <stop offset="100%" stopColor="#8B151B" />
                </linearGradient>
              </defs>
              <path
                d="M80 0 C 138 140, 22 260, 80 375 C 142 490, 18 620, 80 750 C 142 880, 18 1010, 80 1125 C 138 1250, 24 1375, 80 1500"
                stroke="#D8C39E"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
              <motion.path
                d="M80 0 C 138 140, 22 260, 80 375 C 142 490, 18 620, 80 750 C 142 880, 18 1010, 80 1125 C 138 1250, 24 1375, 80 1500"
                stroke="url(#coDoRibbonGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength: ribbonPathLength }}
              />
            </svg>
          </div>

          <div className="relative z-10 divide-y divide-[#E3D7C3]/60 lg:divide-y-0">
            {PROCESS_STEPS.map((item, idx) => (
              <WindingStepChapter key={item.step} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Kết quả thành phẩm — thoáng, không đóng khung cứng */}
        <div ref={finaleRef} className="mt-6 pt-6 sm:mt-12 sm:pt-10 border-t border-[#D8C39E]/70">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.14em] text-[#8B151B] uppercase">
                Kết quả thành phẩm
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#1E1412] sm:text-2xl">
                Nguyên chiếc bề thế — Màu khói hổ phách tự nhiên
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4B44] sm:text-base">
                Nhờ giữ nguyên phần xương ống và lớp da dê tai bé đặc trưng, đùi dê hun khói Minh
                Nội tạo ấn tượng thị giác ngay khi mở hộp hoặc bày lên khay gỗ. Phần thịt bên trong
                giữ sắc hồng tự nhiên, thơm dịu mùi khói gỗ sồi và đậm đà khi dùng cùng tương nếp
                chấm kèm.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5 lg:col-span-7 overflow-hidden py-2">
              <motion.div
                style={{ x: finaleLeftX }}
                className="group aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_20px_44px_-20px_rgba(30,20,18,0.24)]"
              >
                <img
                  src="/images/smoked-leg-detail.jpg"
                  alt="Cận cảnh đùi dê hun khói nguyên chiếc vừa ra lò"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </motion.div>
              <motion.div
                style={{ x: finaleRightX }}
                className="group aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_20px_44px_-20px_rgba(30,20,18,0.24)]"
              >
                <img
                  src="/images/sliced-plate.jpg"
                  alt="Mặt cắt lát thịt đùi dê hun khói Minh Nội"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
