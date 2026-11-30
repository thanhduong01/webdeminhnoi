"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowDownRight, Award, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { AmbientSmokeRibbons, ParallaxCoDoDiorama } from "./HeritageVectors";
import { LUXURY_EASE } from "./MotionPrimitives";
import { SITE_CONFIG } from "@/lib/site-config";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 85, damping: 24, restDelta: 0.001 });

  // 4 tầng chuyển động tách lớp theo cuộn
  const mainBoxY = useTransform(smooth, [0, 1], [0, 56]);
  const mainBoxScale = useTransform(smooth, [0, 1], [1, 0.96]);
  const slicedCardY = useTransform(smooth, [0, 1], [0, -48]);
  const slicedCardX = useTransform(smooth, [0, 1], [0, -16]);
  const badgeRotate = useTransform(smooth, [0, 1], [0, 95]);
  const badgeY = useTransform(smooth, [0, 1], [0, -32]);
  const textY = useTransform(smooth, [0, 1], [0, 32]);
  const textFade = useTransform(smooth, [0, 0.8], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden heritage-paper pb-14 sm:pb-24"
    >
      {/* Diorama Cố Đô đa lớp chuyển động theo cuộn */}
      <ParallaxCoDoDiorama scrollYProgress={scrollYProgress} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-7 sm:px-6 sm:pt-14 lg:px-8 lg:pt-18">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Cột nội dung biên tập thoáng, không đóng khung */}
          <motion.div style={{ opacity: textFade, y: textY }} className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#8B151B] uppercase"
            >
              <span className="h-[2px] w-7 bg-[#C98A00]" />
              <span>Đặc sản Cố Đô • Tết Đinh Mùi 2027</span>
            </motion.div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.24] tracking-tight text-[#1E1412] sm:text-5xl sm:leading-[1.2] lg:text-[54px] lg:leading-[1.18]">
              <span className="block overflow-hidden py-[0.14em] -my-[0.14em]">
                <motion.span
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.78, delay: 0.12, ease: LUXURY_EASE }}
                  className="block"
                >
                  Đùi Dê Hun Khói
                </motion.span>
              </span>
              <span className="block overflow-hidden py-[0.14em] -my-[0.14em]">
                <motion.span
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.78, delay: 0.22, ease: LUXURY_EASE }}
                  className="block"
                >
                  Nguyên Chiếc <span className="text-[#8B151B]">Dê Minh Nội</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: LUXURY_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#5A4B44] sm:text-lg"
            >
              Tuyển chọn từ nguồn <strong className="font-semibold text-[#1E1412]">dê tai bé</strong>{" "}
              săn chắc, tẩm ướp gia vị khép kín, mát-xa thẩm thấu và hun khói{" "}
              <strong className="font-semibold text-[#1E1412]">
                gỗ sồi chuyên dùng cho thực phẩm
              </strong>
              . Một món quà đặc sản Cố Đô trang trọng cho{" "}
              <strong className="font-semibold text-[#1E1412]">quà biếu đối tác</strong> và{" "}
              <strong className="font-semibold text-[#1E1412]">bàn tiệc sum họp</strong>.
            </motion.p>

            {/* 2 nút CTA chính cân đối 100% chiều ngang trên mobile, pill ngang trên desktop */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46, ease: LUXURY_EASE }}
              className="mt-6 sm:mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <a
                href="#bang-gia"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#8B151B] px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] shadow-[0_14px_30px_-12px_rgba(139,21,27,0.55)] transition-all hover:bg-[#680E13] hover:-translate-y-0.5"
              >
                Xem bảng giá & quy cách
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href={SITE_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#1E1412] shadow-sm transition-all hover:bg-[#1E1412] hover:text-[#FAF6EE] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4 text-[#8B151B]" />
                Nhận báo giá qua Zalo
              </a>
            </motion.div>

            {/* Dải chứng nhận đã xác minh */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-7 sm:mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E3D7C3]/80 pt-4 sm:pt-5 text-xs font-medium text-[#5A4B44]"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#8B151B]" />
                <span>ISO 22000:2018</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#B57C00]" />
                <span>Chứng nhận OCOP 3 Sao</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#8B151B]" />
                <span>Top 10 Thương Hiệu Uy Tín 2025</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Cột hình ảnh thoáng, không đóng khung cứng */}
          <div className="relative lg:col-span-6">
            {/* Làn khói gỗ sồi uốn lượn phía sau */}
            <AmbientSmokeRibbons className="absolute -top-16 -right-8 z-0 h-64 w-52 opacity-75" />

            {/* Con dấu vàng kim xoay nhẹ theo cuộn */}
            <motion.div
              style={{ rotate: badgeRotate, y: badgeY }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4, ease: LUXURY_EASE }}
              className="pointer-events-none absolute -top-6 -right-3 z-20 hidden sm:flex h-24 w-24 items-center justify-center rounded-full bg-[#FAF6EE]/95 shadow-[0_14px_30px_-10px_rgba(139,21,27,0.22)]"
            >
              <svg viewBox="0 0 100 100" className="h-20 w-20">
                <defs>
                  <path
                    id="heroSealCircle"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text fill="#8B151B" fontSize="7.5" fontWeight="700" letterSpacing="1.8">
                  <textPath href="#heroSealCircle">
                    • TẾT ĐINH MÙI • ĐẶC SẢN CỐ ĐÔ •
                  </textPath>
                </text>
              </svg>
              <span className="absolute text-xs font-extrabold text-[#B57C00]">2027</span>
            </motion.div>

            {/* Ảnh hộp quà chính bo góc mềm, đổ bóng ấm không đóng khung */}
            <motion.div
              style={{ y: mainBoxY, scale: mainBoxScale }}
              initial={{ opacity: 0, scale: 0.94, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
              className="relative z-10 overflow-hidden rounded-3xl shadow-[0_32px_70px_-24px_rgba(30,20,18,0.28)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1E1412]">
                <motion.img
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.3, delay: 0.16, ease: LUXURY_EASE }}
                  src="/images/hero-gift-box.jpg"
                  alt="Bộ hộp quà Đùi dê hun khói Dê Minh Nội - Tinh hoa ẩm thực Cố Đô"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            {/* Ảnh thành phẩm thái lát trượt ngược chiều tạo chiều sâu nổi */}
            <motion.div
              style={{ y: slicedCardY, x: slicedCardX }}
              initial={{ opacity: 0, y: 40, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5 }}
              transition={{ duration: 0.9, delay: 0.45, ease: LUXURY_EASE }}
              whileHover={{ rotate: 0, scale: 1.04 }}
              className="relative z-20 mt-4 sm:mt-0 sm:absolute sm:-bottom-10 sm:-left-6 sm:w-52 overflow-hidden rounded-2xl bg-[#FAF6EE]/95 p-2 shadow-[0_24px_48px_-16px_rgba(30,20,18,0.26)] backdrop-blur-sm"
            >
              <div className="aspect-[4/4.4] overflow-hidden rounded-xl">
                <img
                  src="/images/sliced-plate.jpg"
                  alt="Thịt đùi dê hun khói Minh Nội thái lát mỏng bày đĩa"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-2 px-1 text-[11px] font-medium leading-snug text-[#1E1412]">
                Thớ thịt hồng tự nhiên, da giòn thơm mùi khói gỗ sồi
              </p>
            </motion.div>
          </div>
        </div>

        {/* Chỉ báo cuộn xuống */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 hidden justify-center lg:flex"
        >
          <a
            href="#tet-dinh-mui"
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-[#5A4B44] uppercase shadow-sm transition-colors hover:text-[#8B151B]"
          >
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#8B151B]" />
            </motion.span>
            Cuộn xuống để khám phá
          </a>
        </motion.div>
      </div>
    </section>
  );
}
