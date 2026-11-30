"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { CoDoHeritageLineArt } from "./HeritageMotifs";
import { LUXURY_EASE, RevealBlock } from "./MotionPrimitives";

export function ContactFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setShowBackToTop(false);
        return;
      }
      const progress = window.scrollY / scrollable;
      // Xuất hiện khi người dùng kéo xuống gần cuối trang (> 65% chiều dài trang)
      setShowBackToTop(progress > 0.65);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        id="lien-he"
        className="relative z-50 -mt-6 rounded-t-[28px] overflow-hidden bg-[#241311] text-[#FAF6EE] border-t-4 border-[#C98A00]"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-[0.11] text-[#E5A800]">
          <CoDoHeritageLineArt className="mx-auto w-full max-w-[1440px] h-auto" />
        </div>

        <RevealBlock className="relative mx-auto max-w-7xl px-4 pt-9 pb-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12">
            {/* Thương hiệu */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <div className="rounded-xl bg-[#FAF6EE] p-1.5">
                  <img
                    src="/images/logo-minh-noi.jpg"
                    alt="Logo Dê Minh Nội"
                    className="h-12 w-12 object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#F2C14E]">
                    {SITE_CONFIG.brandName}
                  </h2>
                  <p className="text-xs tracking-[0.14em] text-[#E3D7C3] uppercase">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#E3D7C3]/90">
                Công ty TNHH Minh Nội — Chuyên chế biến và cung cấp Đùi dê tai bé hun khói nguyên
                chiếc, bộ hộp quà biếu đối tác Tết Đinh Mùi 2027 và đặc sản thưởng thức cho gia
                đình.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                <a
                  href={SITE_CONFIG.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8B151B] px-4 py-2.5 sm:px-5 text-xs font-semibold text-[#FAF6EE] transition-colors hover:bg-[#A61B22]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#F2C14E]" />
                  <span>Zalo: {SITE_CONFIG.hotlineDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 sm:px-5 text-xs font-semibold text-[#FAF6EE] transition-colors hover:bg-white/20 hover:text-[#F2C14E]"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span>Messenger</span>
                </a>
              </div>
            </div>

            {/* Thông tin liên hệ */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#F2C14E] uppercase">
                Thông tin liên hệ
              </h3>
              <ul className="space-y-3.5 text-sm text-[#E3D7C3]">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C14E]" />
                  <div>
                    <span className="block text-xs text-[#E3D7C3]/70">Hotline / Zalo</span>
                    <a
                      href={`tel:${SITE_CONFIG.hotlineRaw}`}
                      className="font-semibold text-[#FAF6EE] hover:text-[#F2C14E] tabular-nums"
                    >
                      {SITE_CONFIG.hotlineDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C14E]" />
                  <div>
                    <span className="block text-xs text-[#E3D7C3]/70">Email</span>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-medium text-[#FAF6EE] hover:text-[#F2C14E] break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C14E]" />
                  <div>
                    <span className="block text-xs text-[#E3D7C3]/70">Địa chỉ liên hệ</span>
                    <span className="font-medium text-[#FAF6EE]">{SITE_CONFIG.address}</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Kênh chính thức */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#F2C14E] uppercase">
                Kênh chính thức
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E3D7C3]">
                <li>
                  <a
                    href={SITE_CONFIG.fanpageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F2C14E]"
                  >
                    Fanpage Dê Minh Nội
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F2C14E]"
                  >
                    Nhắn tin qua Messenger
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F2C14E]"
                  >
                    Tư vấn Zalo trực tiếp
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a href="#bang-gia" className="hover:text-[#F2C14E]">
                    Bảng giá Hộp quà & Theo cân
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#E3D7C3]/75 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026–2027 Dê Minh Nội. Tinh hoa Ẩm thực Cố Đô.</p>
            <p>Quà Tết Đinh Mùi 2027 • Khác biệt đúng dịp – Trao gửi chân tình</p>
          </div>
        </RevealBlock>
      </footer>

      {/* Nút nổi Quay về đầu trang xuất hiện mượt khi kéo gần cuối trang */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Quay về đầu trang"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="fixed right-4 bottom-20 z-[60] md:right-8 md:bottom-8 inline-flex items-center gap-2 rounded-full bg-[#8B151B] px-4 py-3 text-xs font-semibold text-[#FAF6EE] shadow-[0_16px_36px_-10px_rgba(30,20,18,0.45)] ring-1 ring-[#F2C14E]/60 transition-colors hover:bg-[#680E13] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4 text-[#F2C14E]" />
            <span className="hidden sm:inline">Đầu trang</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Thanh liên hệ nhanh cố định trên di động */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#D8C39E] bg-[#FAF6EE]/95 px-3 py-2 backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${SITE_CONFIG.hotlineRaw}`}
            className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-xs font-bold text-[#8B151B] shadow-sm"
          >
            <Phone className="h-3.5 w-3.5" />
            Hotline
          </a>
          <a
            href={SITE_CONFIG.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-full bg-[#8B151B] py-2.5 text-xs font-bold text-[#FAF6EE] shadow-sm"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Zalo
          </a>
          <a
            href={SITE_CONFIG.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-xs font-bold text-[#1E1412] shadow-sm"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Messenger
          </a>
        </div>
      </div>
    </>
  );
}
