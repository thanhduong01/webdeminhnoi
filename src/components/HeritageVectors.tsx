"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { LUXURY_EASE } from "./MotionPrimitives";

/**
 * Hình vẽ vector Dê núi đứng trên đỉnh núi đá (lấy cảm hứng từ dáng dê biểu trưng Dê Minh Nội)
 * Nét vẽ thủy mặc kết hợp ánh vàng kim/đỏ son tinh tế để đặt làm nền nghệ thuật.
 */
export function MountainGoatOnPeakSvg({
  className = "",
  flipped = false,
}: {
  className?: string;
  flipped?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flipped ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {/* Vầng mặt trời vàng kim mờ phía sau đỉnh núi */}
      <circle cx="166" cy="126" r="88" fill="#E5A800" fillOpacity="0.16" />
      <circle
        cx="166"
        cy="126"
        r="102"
        stroke="#C98A00"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeDasharray="4 7"
      />

      {/* Dáng dê núi vươn mình trên mỏm đá */}
      <g fill="#8B151B" fillOpacity="0.22" stroke="#8B151B" strokeOpacity="0.48" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Cặp sừng cong mềm mại */}
        <path
          d="M150 66 C138 50, 120 48, 108 60 C118 57, 132 59, 142 70"
          fill="none"
          strokeWidth="1.8"
        />
        <path
          d="M156 64 C146 46, 128 42, 116 52"
          fill="none"
          strokeWidth="1.3"
        />
        {/* Thân, cổ, đầu có râu cằm, chân trước giơ cao kiêu hãnh và chân sau bám đá */}
        <path d="M148 70 C156 66, 168 68, 174 76 L181 80 C179 84, 174 86, 169 86 L167 91 C164 89, 163 87, 162 85 C158 92, 160 104, 168 112 C180 116, 198 118, 212 124 C218 122, 224 118, 227 114 C227 122, 224 128, 218 134 C222 146, 226 160, 232 178 L224 180 C218 166, 212 154, 206 144 C198 156, 194 166, 190 176 L183 175 C186 162, 191 150, 196 140 C182 141, 168 140, 154 134 C146 144, 144 156, 144 174 L136 174 C136 154, 138 140, 144 128 C134 132, 124 138, 118 146 L112 141 C119 130, 129 122, 141 116 C138 102, 138 84, 148 70 Z" />
      </g>

      {/* Đỉnh núi đá vôi & đường gân đá nét mảnh */}
      <path
        d="M12 268 L74 196 L108 210 L156 164 L204 182 L248 168 L308 268 Z"
        fill="#C98A00"
        fillOpacity="0.11"
      />
      <path
        d="M12 268 L74 196 L108 210 L156 164 L204 182 L248 168 L308 268"
        stroke="#8B151B"
        strokeOpacity="0.4"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M156 164 L144 214 L132 246 M156 164 L176 208 L194 244 M74 196 L84 236 M248 168 L238 220"
        stroke="#C98A00"
        strokeOpacity="0.45"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Vân mây lượn ngang chân núi */}
      <path
        d="M28 240 C48 230, 74 232, 92 242 C108 234, 132 236, 144 246"
        stroke="#C98A00"
        strokeOpacity="0.5"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M206 232 C226 222, 250 224, 266 234 C278 228, 294 230, 302 238"
        stroke="#8B151B"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Dải núi đá vôi trùng điệp (thủy mặc nhiều lớp) kèm hoa văn sóng mây trải ngang đáy section.
 */
export function LayeredKarstMountainsSvg({
  className = "",
  scrollYProgress,
}: {
  className?: string;
  scrollYProgress?: MotionValue<number>;
}) {
  const fallbackRef = useRef<HTMLDivElement>(null);
  const localScroll = useScroll({
    target: fallbackRef,
    offset: ["start end", "end start"],
  });
  const activeScroll = scrollYProgress ?? localScroll.scrollYProgress;
  const smooth = useSpring(activeScroll, { stiffness: 70, damping: 24 });

  const farX = useTransform(smooth, [0, 1], [-24, 24]);
  const nearX = useTransform(smooth, [0, 1], [28, -28]);

  return (
    <div ref={fallbackRef} className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {/* Lớp núi xa mờ ánh vàng */}
      <motion.svg
        style={{ x: farX }}
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        className="w-[106%] -ml-[3%] h-full"
      >
        <path
          d="M0 220 L85 128 L165 154 L260 66 L355 138 L440 94 L555 170 L670 112 L780 162 L900 74 L1005 142 L1110 88 L1225 150 L1340 98 L1440 160 V220 H0 Z"
          fill="#C98A00"
          fillOpacity="0.09"
        />
        <path
          d="M0 198 L85 128 L165 154 L260 66 L355 138 L440 94 L555 170 L670 112 L780 162 L900 74 L1005 142 L1110 88 L1225 150 L1340 98 L1440 160"
          stroke="#C98A00"
          strokeOpacity="0.28"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Lớp núi gần sắc đỏ son trầm */}
      <motion.svg
        style={{ x: nearX }}
        viewBox="0 0 1440 180"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-[106%] -ml-[3%] h-[74%]"
      >
        <path
          d="M0 180 L110 112 L205 144 L320 82 L430 148 L560 98 L690 156 L820 104 L955 152 L1095 88 L1220 138 L1350 96 L1440 142 V180 H0 Z"
          fill="#8B151B"
          fillOpacity="0.065"
        />
        <path
          d="M0 154 L110 112 L205 144 L320 82 L430 148 L560 98 L690 156 L820 104 L955 152 L1095 88 L1220 138 L1350 96 L1440 142"
          stroke="#8B151B"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}

/**
 * Diorama Cố Đô đa lớp ở Hero:
 * - Mặt trời vàng kim + Dê núi đứng trên đỉnh núi đá
 * - 2 tầng mây cổ truyền trôi ngang ngược chiều
 * - Núi đá vôi trùng điệp + Cổng Tam Quan + Thuyền nan lướt theo cuộn
 */
export function ParallaxCoDoDiorama({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24, restDelta: 0.001 });

  const sunY = useTransform(smooth, [0, 1], [0, 75]);
  const sunRotate = useTransform(smooth, [0, 1], [0, 38]);
  const goatY = useTransform(smooth, [0, 1], [0, 40]);
  const cloudLeftX = useTransform(smooth, [0, 1], [0, -90]);
  const cloudRightX = useTransform(smooth, [0, 1], [0, 95]);
  const farMountainY = useTransform(smooth, [0, 1], [0, 52]);
  const nearGateY = useTransform(smooth, [0, 1], [0, 22]);
  const boatX = useTransform(smooth, [0, 1], [0, 130]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Mặt trời vàng kim + tia hào quang phía sau */}
      <motion.div
        style={{ y: sunY, rotate: sunRotate }}
        className="absolute -top-14 right-[10%] h-[360px] w-[360px] opacity-[0.18] sm:h-[460px] sm:w-[460px]"
      >
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
          <circle cx="200" cy="200" r="118" fill="#E5A800" fillOpacity="0.3" />
          <circle cx="200" cy="200" r="142" stroke="#C98A00" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="200" cy="200" r="176" stroke="#8B151B" strokeWidth="0.9" strokeDasharray="2 12" />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <line
                key={i}
                x1="200"
                y1="14"
                x2="200"
                y2="40"
                stroke="#C98A00"
                strokeWidth="1.2"
                transform={`rotate(${angle} 200 200)`}
              />
            );
          })}
        </svg>
      </motion.div>

      {/* Hình vẽ Dê núi đứng trên mỏm núi đá phía trái nền Hero */}
      <motion.div
        style={{ y: goatY }}
        className="absolute bottom-8 -left-10 w-64 opacity-[0.55] sm:w-80 lg:left-[2%]"
      >
        <MountainGoatOnPeakSvg className="w-full h-auto" />
      </motion.div>

      {/* Mây cổ truyền trái & phải */}
      <motion.svg
        style={{ x: cloudLeftX }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 220 70"
        fill="none"
        className="absolute top-12 left-[4%] w-40 opacity-[0.26] text-[#C98A00] sm:w-52"
      >
        <path
          d="M20 44 C36 30, 62 30, 78 42 C92 32, 118 34, 128 46 C144 42, 166 46, 174 56 L16 56 C6 52, 10 46, 20 44 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M68 28 C82 20, 102 22, 112 31"
          stroke="#8B151B"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </motion.svg>

      <motion.svg
        style={{ x: cloudRightX }}
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 220 70"
        fill="none"
        className="absolute top-24 right-[6%] w-36 opacity-[0.24] text-[#8B151B] sm:w-48"
      >
        <path
          d="M34 46 C50 34, 74 34, 88 45 C102 34, 126 36, 138 48 C154 45, 176 48, 184 58 L28 58 C18 54, 24 48, 34 46 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Lớp núi đá vôi xa */}
      <motion.svg
        style={{ y: farMountainY }}
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-48 w-full opacity-[0.18] text-[#C98A00] sm:h-60"
      >
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: LUXURY_EASE }}
          d="M0 220 L70 130 L135 162 L210 78 L295 148 L365 110 L460 190 L580 158 L690 198 L830 132 L925 166 L1020 84 L1115 148 L1210 92 L1310 152 L1390 110 L1440 165"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M0 220 L70 130 L135 162 L210 78 L295 148 L365 110 L460 190 L580 158 L690 198 L830 132 L925 166 L1020 84 L1115 148 L1210 92 L1310 152 L1390 110 L1440 165 V240 H0 Z"
          fill="currentColor"
          fillOpacity="0.16"
        />
      </motion.svg>

      {/* Lớp Cổng Tam Quan, Đền & Dòng sông */}
      <motion.svg
        style={{ y: nearGateY }}
        viewBox="0 0 1440 220"
        fill="none"
        className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[1440px] opacity-[0.22] text-[#8B151B]"
      >
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.15, ease: LUXURY_EASE }}
          d="M278 116 Q326 98 374 116 L364 124 L288 124 Z M268 128 Q326 112 384 128 L374 136 L278 136 Z M268 136 H384 V194 H268 Z M282 194 V166 A10 10 0 0 1 302 166 V194 M312 194 V160 A14 14 0 0 1 340 160 V194 M350 194 V166 A10 10 0 0 1 370 166 V194 M230 194 V156 H268 M384 156 H422 V194"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.25, ease: LUXURY_EASE }}
          d="M422 192 C540 176, 650 202, 780 186 C900 172, 1010 198, 1140 184"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <motion.g style={{ x: boatX }}>
          <path
            d="M580 182 Q606 190 632 182 L623 188 H589 Z M604 182 V169 M604 172 L614 177"
            stroke="#8B151B"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M780 180 Q802 187 824 180 L816 185 H788 Z M800 180 V170"
            stroke="#C98A00"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </motion.g>
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: LUXURY_EASE }}
          d="M1085 138 Q1135 122 1185 138 L1176 146 H1094 Z M1100 146 H1170 V186 H1100 Z M1124 186 V164 H1146 V186"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}

/**
 * Phông nền đặc sản đa lớp dùng chung cho các section:
 * Hình vẽ dê núi trên đỉnh đá + dãy núi trùng điệp + họa tiết mây cổ & huy hiệu đặc sản.
 */
export function SectionSpecialtyBackdrop({
  goatSide = "right",
  showMountains = true,
  scrollYProgress,
}: {
  goatSide?: "left" | "right" | "both";
  showMountains?: boolean;
  scrollYProgress?: MotionValue<number>;
}) {
  const localRef = useRef<HTMLDivElement>(null);
  const localScroll = useScroll({
    target: localRef,
    offset: ["start end", "end start"],
  });
  const active = scrollYProgress ?? localScroll.scrollYProgress;
  const smooth = useSpring(active, { stiffness: 70, damping: 24 });

  const goatParallaxY = useTransform(smooth, [0, 1], [-28, 42]);
  const medallionRotate = useTransform(smooth, [0, 1], [0, 45]);

  return (
    <div ref={localRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Hoa văn tròn đồng tâm kiểu cổ truyền ở góc đối diện */}
      <motion.svg
        style={{ rotate: medallionRotate }}
        viewBox="0 0 360 360"
        fill="none"
        className={`absolute -top-20 h-72 w-72 opacity-[0.12] sm:h-96 sm:w-96 ${
          goatSide === "right" ? "-left-20" : "-right-20"
        }`}
      >
        <circle cx="180" cy="180" r="160" stroke="#C98A00" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="180" cy="180" r="126" stroke="#8B151B" strokeWidth="1" />
        <circle cx="180" cy="180" r="92" stroke="#C98A00" strokeWidth="1" strokeDasharray="2 6" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d="M180 28 L187 48 L180 56 L173 48 Z"
            fill="#C98A00"
            fillOpacity="0.4"
            transform={`rotate(${i * 30} 180 180)`}
          />
        ))}
      </motion.svg>

      {/* Hình vẽ Dê núi bên phải */}
      {(goatSide === "right" || goatSide === "both") && (
        <motion.div
          style={{ y: goatParallaxY }}
          className="absolute top-12 -right-8 w-56 opacity-[0.55] sm:w-72 lg:right-2"
        >
          <MountainGoatOnPeakSvg className="w-full h-auto" />
        </motion.div>
      )}

      {/* Hình vẽ Dê núi bên trái */}
      {(goatSide === "left" || goatSide === "both") && (
        <motion.div
          style={{ y: goatParallaxY }}
          className="absolute bottom-20 -left-8 w-56 opacity-[0.5] sm:w-72 lg:left-2"
        >
          <MountainGoatOnPeakSvg flipped className="w-full h-auto" />
        </motion.div>
      )}

      {/* Dãy núi đá vôi trùng điệp trải ngang đáy section */}
      {showMountains && (
        <LayeredKarstMountainsSvg
          scrollYProgress={active}
          className="absolute inset-x-0 bottom-0 h-36 sm:h-48"
        />
      )}
    </div>
  );
}

/**
 * Làn khói gỗ sồi uốn lượn mềm mại bằng SVG animation liên tục.
 */
export function AmbientSmokeRibbons({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 320"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <motion.path
        d="M70 305 C35 250, 110 210, 75 155 C45 105, 115 65, 82 15"
        stroke="#C98A00"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0.2, opacity: 0.15 }}
        animate={{
          pathLength: [0.25, 0.95, 0.25],
          y: [12, -16, 12],
          opacity: [0.12, 0.35, 0.12],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M145 310 C180 250, 105 200, 150 145 C185 98, 120 55, 155 10"
        stroke="#8B151B"
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={{ pathLength: 0.2, opacity: 0.12 }}
        animate={{
          pathLength: [0.2, 0.9, 0.2],
          y: [16, -18, 16],
          opacity: [0.1, 0.28, 0.1],
        }}
        transition={{ duration: 8.5, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M205 295 C175 245, 235 195, 198 145 C168 105, 222 65, 195 22"
        stroke="#C98A00"
        strokeWidth="1"
        strokeDasharray="4 6"
        strokeLinecap="round"
        animate={{
          y: [10, -14, 10],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 6.2, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

/**
 * Các họa tiết đặc sản bay lơ lửng theo tiến độ cuộn (lá gỗ sồi, vân mây, ấn dấu kim cương).
 */
export function FloatingHeritageElements({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });

  const leaf1Y = useTransform(smooth, [0, 1], [-30, 150]);
  const leaf1Rotate = useTransform(smooth, [0, 1], [-18, 42]);
  const leaf2Y = useTransform(smooth, [0, 1], [60, -110]);
  const leaf2Rotate = useTransform(smooth, [0, 1], [25, -35]);
  const cloudY = useTransform(smooth, [0, 1], [-20, 90]);
  const cloudX = useTransform(smooth, [0, 1], [-25, 45]);
  const sparkY = useTransform(smooth, [0, 1], [40, -90]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Lá gỗ sồi góc trái trên */}
      <motion.svg
        style={{ y: leaf1Y, rotate: leaf1Rotate }}
        viewBox="0 0 64 64"
        fill="none"
        className="absolute top-[12%] left-[3%] h-12 w-12 opacity-30 text-[#8B151B]"
      >
        <path
          d="M32 6 C46 16, 52 34, 32 54 C12 34, 18 16, 32 6 Z"
          fill="#8B151B"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M32 8 V58 M32 22 L43 17 M32 32 L44 27 M32 42 L40 38 M32 22 L21 17 M32 32 L20 27 M32 42 L24 38"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Lá gỗ sồi vàng kim góc phải giữa */}
      <motion.svg
        style={{ y: leaf2Y, rotate: leaf2Rotate }}
        viewBox="0 0 64 64"
        fill="none"
        className="absolute top-[52%] right-[4%] h-14 w-14 opacity-35 text-[#C98A00]"
      >
        <path
          d="M32 6 C46 16, 52 34, 32 54 C12 34, 18 16, 32 6 Z"
          fill="#E5A800"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M32 8 V58 M32 24 L42 19 M32 36 L43 31 M32 24 L22 19 M32 36 L21 31"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Vân mây cổ bên phải trên */}
      <motion.svg
        style={{ y: cloudY, x: cloudX }}
        viewBox="0 0 120 48"
        fill="none"
        className="absolute top-[22%] right-[8%] w-28 opacity-25 text-[#8B151B]"
      >
        <path
          d="M14 34 C24 22, 42 22, 52 30 C62 20, 82 22, 92 32 C102 30, 112 34, 108 40 H10 C6 37, 8 34, 14 34 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Ấn dấu kim cương bên trái dưới */}
      <motion.svg
        style={{ y: sparkY }}
        viewBox="0 0 48 48"
        fill="none"
        className="absolute bottom-[18%] left-[6%] h-10 w-10 opacity-30"
      >
        <path d="M24 4 L40 24 L24 44 L8 24 Z" stroke="#C98A00" strokeWidth="1.4" />
        <path
          d="M24 12 L33 24 L24 36 L15 24 Z"
          fill="#8B151B"
          fillOpacity="0.15"
          stroke="#8B151B"
          strokeWidth="1.1"
        />
        <circle cx="24" cy="24" r="3" fill="#C98A00" />
      </motion.svg>
    </div>
  );
}

/**
 * Con dấu di sản quay mượt theo thao tác cuộn trang (đã canh vừa chu vi, không cắt chữ).
 */
export function RotatingHeritageSeal({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(
    useSpring(scrollYProgress, { stiffness: 65, damping: 20 }),
    [0, 1],
    [0, 140]
  );

  return (
    <div ref={ref} className={`relative inline-flex items-center justify-center ${className}`}>
      <motion.svg
        style={{ rotate }}
        viewBox="0 0 140 140"
        className="h-28 w-28 sm:h-32 sm:w-32"
        aria-hidden="true"
      >
        <defs>
          <path
            id="minhNoiSealPath"
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <circle cx="70" cy="70" r="64" stroke="#C98A00" strokeWidth="1" strokeDasharray="3 4" fill="none" />
        <circle cx="70" cy="70" r="36" stroke="#8B151B" strokeWidth="1" fill="#FAF6EE" />
        <text
          fill="#8B151B"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="2.1"
        >
          <textPath href="#minhNoiSealPath" startOffset="0%">
            DÊ MINH NỘI • TINH HOA ẨM THỰC CỐ ĐÔ •
          </textPath>
        </text>
      </motion.svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span className="text-[10px] font-bold tracking-widest text-[#B57C00] uppercase">ISO</span>
        <span className="mt-0.5 text-xs font-extrabold text-[#8B151B]">22000</span>
      </div>
    </div>
  );
}
