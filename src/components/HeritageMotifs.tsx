"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LUXURY_EASE } from "./MotionPrimitives";

/**
 * Minh họa nét mảnh phong cảnh Cố Đô (Tam Quan, núi đá vôi, sông nước)
 * với hiệu ứng tự vẽ nét (stroke pathLength) mượt mà.
 */
export function CoDoHeritageLineArt({
  className = "",
  strokeColor = "currentColor",
  animateOnMount = false,
}: {
  className?: string;
  strokeColor?: string;
  animateOnMount?: boolean;
}) {
  const paths = [
    // Mây cổ truyền trái & phải
    {
      d: "M42 62 C55 54, 72 54, 84 62 C92 56, 108 58, 114 66 C122 66, 128 73, 120 78 L36 78 C28 73, 33 65, 42 62 Z",
      w: 1.2,
      delay: 0.15,
    },
    {
      d: "M1068 54 C1082 46, 1100 46, 1112 54 C1122 48, 1138 51, 1144 59 C1152 60, 1156 67, 1148 72 L1060 72 C1052 67, 1058 58, 1068 54 Z",
      w: 1.2,
      delay: 0.25,
    },
    // Dãy núi đá vôi Cố Đô bên trái
    {
      d: "M0 190 L48 118 L78 142 L116 86 L154 134 L182 112 L228 190",
      w: 1.4,
      delay: 0.05,
    },
    {
      d: "M116 86 L124 128 M154 134 L162 162 M78 142 L84 170",
      w: 1,
      delay: 0.3,
    },
    // Cổng Tam Quan Cố Đô
    {
      d: "M278 116 Q326 98 374 116 L364 124 L288 124 Z M268 128 Q326 112 384 128 L374 136 L278 136 Z M268 136 H384 V190 H268 Z M282 190 V162 A10 10 0 0 1 302 162 V190 M312 190 V156 A14 14 0 0 1 340 156 V190 M350 190 V162 A10 10 0 0 1 370 162 V190 M236 190 V154 H268 M384 154 H416 V190",
      w: 1.35,
      delay: 0.12,
    },
    // Dòng sông uốn lượn & thuyền nan
    {
      d: "M416 188 C510 176, 590 196, 690 184 C780 172, 860 194, 960 182",
      w: 1.25,
      delay: 0.2,
    },
    {
      d: "M545 178 Q565 185 586 178 L579 183 H552 Z M565 178 V168 M724 176 Q744 183 764 176 L757 181 H731 Z M742 176 V167",
      w: 1.2,
      delay: 0.35,
    },
    // Đền mái ngói & núi đá vôi bên phải
    {
      d: "M845 138 Q895 122 945 138 L936 146 H854 Z M860 146 H930 V182 H860 Z M884 182 V160 H906 V182",
      w: 1.3,
      delay: 0.22,
    },
    {
      d: "M950 190 L995 112 L1035 140 L1085 74 L1132 130 L1164 102 L1200 172",
      w: 1.4,
      delay: 0.1,
    },
    {
      d: "M1085 74 L1092 126 M1132 130 L1140 164",
      w: 1,
      delay: 0.32,
    },
  ];

  return (
    <svg
      viewBox="0 0 1200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {paths.map((p, idx) => (
        <motion.path
          key={idx}
          d={p.d}
          stroke={strokeColor}
          strokeWidth={p.w}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          {...(animateOnMount
            ? { animate: { pathLength: 1, opacity: 1 } }
            : {
                whileInView: { pathLength: 1, opacity: 1 },
                viewport: { once: true, amount: 0.2 },
              })}
          transition={{ duration: 1.4, delay: p.delay, ease: LUXURY_EASE }}
        />
      ))}
      <line
        x1="0"
        y1="190"
        x2="1200"
        y2="190"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

/**
 * Đường nét tự vẽ theo tiến độ cuộn (scroll-linked SVG pathLength) như Video mẫu 2.
 */
export function ScrollProgressRiverDivider({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 900 32" fill="none" className="h-6 w-full max-w-4xl">
        <path
          d="M10 16 Q 120 4, 225 16 T 430 16"
          stroke="#E3D7C3"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <motion.path
          d="M10 16 Q 120 4, 225 16 T 430 16"
          stroke="#8B151B"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <g transform="translate(436, 8)">
          <path d="M14 1L20 8L14 15L8 8L14 1Z" stroke="#8B151B" strokeWidth="1.2" />
          <circle cx="14" cy="8" r="2.2" fill="#C98A00" />
        </g>
        <path
          d="M470 16 Q 580 28, 685 16 T 890 16"
          stroke="#E3D7C3"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <motion.path
          d="M470 16 Q 580 28, 685 16 T 890 16"
          stroke="#C98A00"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
}

export function HeritageDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D8C39E] to-[#C98A00]/60" />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
        <path d="M14 1L20 8L14 15L8 8L14 1Z" stroke="#8B151B" strokeWidth="1.2" />
        <circle cx="14" cy="8" r="2.2" fill="#C98A00" />
        <path d="M1 8H6M22 8H27" stroke="#C98A00" strokeWidth="1.2" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D8C39E] to-[#C98A00]/60" />
    </div>
  );
}
