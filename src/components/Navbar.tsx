"use client";

import React, { useState } from "react";
import { Menu, Phone, X, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "#tet-dinh-mui", label: "Quà Tết Đinh Mùi" },
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#bang-gia", label: "Bảng giá" },
  { href: "#chung-nhan", label: "Chứng nhận" },
  { href: "#huong-dan", label: "Hướng dẫn ăn & bảo quản" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3D7C3]/70 bg-[#FAF6EE]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3 focus:outline-none shrink-0"
          aria-label="Trang chủ Dê Minh Nội"
        >
          <img
            src="/images/logo-minh-noi.jpg"
            alt="Logo Dê Minh Nội"
            className="h-11 w-11 object-contain mix-blend-multiply sm:h-12 sm:w-12"
          />
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#8B151B] sm:text-lg">
              DÊ MINH NỘI
            </span>
            <span className="block text-[11px] font-medium tracking-[0.12em] text-[#5A4B44] uppercase">
              Tinh hoa Ẩm thực Cố Đô
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] xl:text-sm font-medium text-[#3B2E29] transition-colors hover:text-[#8B151B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex shrink-0">
          <a
            href={`tel:${SITE_CONFIG.hotlineRaw}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-xs xl:text-sm font-semibold text-[#1E1412] shadow-sm transition-colors hover:text-[#8B151B] tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#8B151B]" />
            {SITE_CONFIG.hotlineDisplay}
          </a>
          <a
            href={SITE_CONFIG.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#8B151B] px-4 py-2 text-xs xl:text-sm font-semibold text-[#FAF6EE] shadow-sm transition-colors hover:bg-[#680E13]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Tư vấn Zalo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-full bg-white/80 p-2 text-[#1E1412] shadow-sm lg:hidden"
          aria-label={open ? "Đóng menu" : "Mở menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E3D7C3]/70 bg-[#FAF6EE] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-[#1E1412] hover:text-[#8B151B]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2.5 pt-3 border-t border-[#E3D7C3]/70">
              <a
                href={`tel:${SITE_CONFIG.hotlineRaw}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-3 py-2.5 text-sm font-semibold text-[#8B151B] shadow-sm"
              >
                <Phone className="h-4 w-4" />
                Gọi ngay
              </a>
              <a
                href={SITE_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8B151B] px-3 py-2.5 text-sm font-semibold text-[#FAF6EE] shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Nhắn Zalo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
