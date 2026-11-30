"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  MessageCircle,
  Phone,
  Play,
  Snowflake,
  Sparkles,
  Utensils,
  Scissors,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { AmbientSmokeRibbons, SectionSpecialtyBackdrop } from "./HeritageVectors";
import { LUXURY_EASE, RevealBlock, RevealMask } from "./MotionPrimitives";

const GUIDE_STEPS = [
  {
    num: "01",
    icon: Snowflake,
    title: "Chuẩn bị đùi dê trước khi thái",
    detail:
      "Đùi dê hun khói nguyên chiếc được bảo quản lạnh chuẩn vệ sinh. Tư vấn viên Minh Nội sẽ hướng dẫn cụ thể thời điểm chuẩn bị phù hợp điều kiện thực tế để bề mặt thịt mềm vừa phải, thái mượt không vỡ lát.",
  },
  {
    num: "02",
    icon: Scissors,
    title: "Cố định trên khay gỗ & Thái lát mỏng",
    detail:
      "Đặt chắc phần xương ống lên khay đựng đùi chuyên dụng, dùng dụng cụ cắt thịt thái những lát mỏng đều có cả phần da giòn và thớ thịt hồng săn chắc bên trong.",
  },
  {
    num: "03",
    icon: Utensils,
    title: "Bày đĩa & Thưởng thức cùng tương nếp",
    detail:
      "Xếp lát thịt tỏa đều trên đĩa, chấm kèm tương nếp sạch có sẵn trong bộ sản phẩm để vị ngọt tự nhiên của thịt dê tai bé hòa quyện trọn vẹn với hương khói gỗ sồi thanh dịu.",
  },
  {
    num: "04",
    icon: Sparkles,
    title: "Bảo quản phần chưa dùng hết đúng chuẩn",
    detail:
      "Bọc kín và bảo quản lạnh đúng hướng dẫn trên nhãn và tư vấn trực tiếp từ đội ngũ Minh Nội để giữ hương vị ổn định cho những bữa sum họp tiếp theo.",
  },
] as const;

export function UsageGuideSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [hasVideoSource, setHasVideoSource] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 45%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  // Chuyển động đa lớp theo cuộn: video nổi nhẹ, đường dẫn tiến trình tự vẽ
  const videoY = useTransform(smooth, [0, 1], [34, -22]);
  const videoRotate = useTransform(smooth, [0, 1], [-1.8, 0.8]);
  const lineProgress = useTransform(smooth, [0.05, 0.9], [0, 1]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || !hasVideoSource) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="huong-dan"
      ref={sectionRef}
      className="relative z-[45] -mt-5 sm:-mt-6 overflow-hidden rounded-t-[28px] sm:rounded-t-[32px] heritage-ivory-pattern py-10 sm:py-20 shadow-[0_-20px_48px_-24px_rgba(30,20,18,0.12)]"
    >
      {/* Nền núi non, dê núi, làn khói gỗ sồi & nét mây Cố Đô */}
      <SectionSpecialtyBackdrop goatSide="right" scrollYProgress={scrollYProgress} />
      <AmbientSmokeRibbons className="absolute -top-10 left-4 h-72 w-56 opacity-45" />
      <motion.svg
        animate={{ x: [0, 18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 220 70"
        fill="none"
        className="pointer-events-none absolute top-20 right-[6%] w-40 opacity-[0.16] text-[#C98A00]"
        aria-hidden="true"
      >
        <path
          d="M24 44 C40 30, 66 30, 82 42 C96 32, 122 34, 132 46 C148 42, 170 46, 178 56 L20 56 C10 52, 14 46, 24 44 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8B151B] uppercase">
              Hướng dẫn ăn & Bảo quản chuẩn vị
            </p>
          </RevealBlock>
          <RevealMask delay={0.08} className="mt-2.5">
            <h2 className="text-2xl font-bold leading-[1.26] tracking-tight text-[#1E1412] sm:text-4xl sm:leading-[1.22]">
              Trọn vẹn trải nghiệm thưởng thức đùi dê nguyên chiếc
            </h2>
          </RevealMask>
          <RevealBlock delay={0.14}>
            <p className="mt-3 text-sm leading-relaxed text-[#5A4B44] sm:text-base">
              Xem trực tiếp video hướng dẫn thao tác thái lát, bày đĩa và cách bảo quản từ đội ngũ
              Minh Nội — đồng hành 1-1 cùng tư vấn viên cho từng đơn hàng.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-8 sm:mt-12 grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cột Video Hướng Dẫn dọc 9:16 không đóng khung cứng */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              style={{ y: videoY, rotate: videoRotate }}
              className="relative w-full max-w-[330px] sm:max-w-[360px]"
            >
              {/* Vòng sáng hào quang nhẹ phía sau video */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[40px] bg-gradient-to-tr from-[#8B151B]/14 via-[#E5A800]/16 to-transparent blur-2xl"
              />

              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[32px] bg-[#1E1412] shadow-[0_32px_72px_-22px_rgba(30,20,18,0.34)]">
                {/* Video thực tế hướng dẫn thái lát & bảo quản */}
                {hasVideoSource ? (
                  <video
                    ref={videoRef}
                    src="/videos/huong-dan-bao-quan.mp4"
                    poster="/images/sliced-plate.jpg"
                    preload="metadata"
                    playsInline
                    controls={isPlaying}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onError={() => setHasVideoSource(false)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src="/images/sliced-plate.jpg"
                    alt="Video hướng dẫn thái lát và bảo quản Đùi dê hun khói Minh Nội"
                    className="h-full w-full object-cover"
                  />
                )}

                {/* Lớp phủ nút phát tinh tế khi video chưa phát hoặc đang chờ nhúng file */}
                {(!isPlaying || !hasVideoSource) && (
                  <div
                    onClick={togglePlay}
                    className="absolute inset-0 flex flex-col items-center justify-between bg-gradient-to-t from-[#1E1412]/80 via-[#1E1412]/25 to-[#1E1412]/20 p-6 text-center cursor-pointer"
                  >
                    <div className="self-start rounded-full bg-[#FAF6EE]/90 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#8B151B] uppercase backdrop-blur-sm">
                      Video hướng dẫn trực tiếp
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.96 }}
                      className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#FAF6EE]/95 text-[#8B151B] shadow-[0_16px_36px_-8px_rgba(0,0,0,0.45)]"
                    >
                      <span className="absolute inset-0 -m-2 rounded-full bg-[#E5A800]/35 animate-ping" />
                      <Play className="relative ml-1 h-8 w-8 fill-[#8B151B]" />
                    </motion.div>

                    <div className="space-y-1 text-[#FAF6EE]">
                      <p className="text-sm font-bold">
                        Video hướng dẫn thái lát & bảo quản
                      </p>
                      <p className="text-xs text-[#E3D7C3]/90">
                        {hasVideoSource
                          ? "Chạm để phát video hướng dẫn"
                          : "Sẵn sàng hiển thị khi chèn video vào /public/videos/huong-dan-bao-quan.mp4"}
                      </p>
                    </div>
                  </div>
                )}

                {/* Nút phát overlay chỉ hiện khi dừng; khi đang chạy dùng thanh điều khiển video */}
              </div>
            </motion.div>
          </div>

          {/* Cột 4 bước hướng dẫn chuyển động dọc theo trục SVG tự vẽ */}
          <div className="lg:col-span-7">
            <div className="relative pl-8 sm:pl-10">
              {/* Trục dọc tự vẽ theo tiến độ cuộn */}
              <div
                aria-hidden="true"
                className="absolute left-3 top-2 bottom-2 w-[2px] bg-[#E3D7C3]"
              >
                <motion.div
                  style={{ scaleY: lineProgress, transformOrigin: "top" }}
                  className="h-full w-full bg-gradient-to-b from-[#8B151B] via-[#C98A00] to-[#8B151B]"
                />
              </div>

              <div className="space-y-8">
                {GUIDE_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = activeStep === idx;
                  return (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.65, delay: idx * 0.08, ease: LUXURY_EASE }}
                      onMouseEnter={() => setActiveStep(idx)}
                      onClick={() => setActiveStep(idx)}
                      className={`group relative cursor-pointer rounded-2xl p-4 sm:p-5 transition-all duration-300 ${
                        isActive ? "bg-[#F3EBDC]/90" : "hover:bg-[#F3EBDC]/45"
                      }`}
                    >
                      {/* Chấm tròn trên trục dọc */}
                      <span
                        className={`absolute -left-[29px] sm:-left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 ${
                          isActive
                            ? "scale-110 bg-[#8B151B] ring-4 ring-[#E5A800]/30"
                            : "bg-[#FAF6EE] ring-2 ring-[#C98A00]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? "bg-[#FAF6EE]" : "bg-[#8B151B]"
                          }`}
                        />
                      </span>

                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isActive
                              ? "bg-[#8B151B] text-[#FAF6EE]"
                              : "bg-[#F3EBDC] text-[#8B151B]"
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold tracking-[0.14em] text-[#B57C00] uppercase">
                            Bước {step.num}
                          </span>
                          <h3 className="mt-0.5 text-lg font-bold text-[#1E1412]">{step.title}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#5A4B44]">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* CTA kết nối tư vấn viên 1-1 cân đối trên mobile */}
            <RevealBlock
              delay={0.2}
              className="mt-7 sm:mt-9 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 sm:pl-10"
            >
              <a
                href={SITE_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#8B151B] px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] shadow-sm transition-all hover:bg-[#680E13] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Nhận hướng dẫn trực tiếp qua Zalo
              </a>
              <a
                href={`tel:${SITE_CONFIG.hotlineRaw}`}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F3EBDC] px-6 py-3.5 text-sm font-semibold text-[#1E1412] transition-colors hover:bg-[#1E1412] hover:text-[#FAF6EE] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#8B151B]" />
                Gọi tư vấn viên: {SITE_CONFIG.hotlineDisplay}
              </a>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
