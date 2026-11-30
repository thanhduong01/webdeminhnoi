"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, FileCheck2, ShieldCheck, X, ZoomIn } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/site-config";
import { RotatingHeritageSeal, SectionSpecialtyBackdrop } from "./HeritageVectors";
import { LUXURY_EASE, RevealBlock, RevealMask, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const ICONS = [ShieldCheck, BadgeCheck, Award, FileCheck2];

type CertItem = (typeof CERTIFICATIONS)[number];

function CertificateVisual({
  cert,
  Icon,
  onOpen,
}: {
  cert: CertItem;
  Icon: typeof ShieldCheck;
  onOpen: (cert: CertItem) => void;
}) {
  if (cert.image) {
    return (
      <button
        type="button"
        onClick={() => onOpen(cert)}
        className="group/img relative block aspect-[1/1.42] w-full overflow-hidden rounded-2xl bg-white p-1.5 text-left shadow-[0_20px_48px_-20px_rgba(30,20,18,0.22)] ring-1 ring-[#E3D7C3]/70 transition-all duration-300 hover:ring-[#C98A00]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B151B]"
        aria-label={`Phóng to ${cert.code}`}
      >
        <img
          src={cert.image}
          alt={`Giấy chứng nhận ${cert.code} — Công ty TNHH Minh Nội`}
          className="h-full w-full rounded-xl object-contain transition-transform duration-500 ease-out group-hover/img:scale-[1.02]"
        />
        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#1E1412]/80 px-3 py-1.5 text-[11px] font-semibold text-[#FAF6EE] opacity-90 shadow-md backdrop-blur-sm transition-all duration-300 group-hover/img:bg-[#8B151B] group-hover/img:opacity-100 sm:opacity-0 sm:group-hover/img:opacity-100">
          <ZoomIn className="h-3.5 w-3.5" />
          Xem rõ
        </span>
      </button>
    );
  }

  return (
    <div className="relative flex aspect-[1/1.42] w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F3EBDC] p-6 text-center shadow-[0_22px_50px_-24px_rgba(30,20,18,0.18)]">
      <div className="relative z-10 flex w-full items-center justify-between text-[10px] font-bold tracking-[0.16em] text-[#B57C00] uppercase">
        <span>Hồ sơ bản gốc</span>
        <span className="rounded-full bg-[#8B151B]/10 px-2.5 py-0.5 text-[#8B151B]">
          {cert.slotCode}
        </span>
      </div>
      <div className="relative z-10 my-auto flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8B151B]/8 text-[#8B151B]">
          <Icon className="h-7 w-7" strokeWidth={1.6} />
        </div>
        <p className="mt-3 text-lg font-extrabold text-[#1E1412] leading-snug">{cert.code}</p>
        <p className="mt-1 text-xs font-semibold text-[#8B151B]">{cert.number}</p>
      </div>
      <div className="relative z-10 w-full border-t border-[#E3D7C3]/80 pt-3 text-[11px] text-[#5A4B44]">
        {cert.period}
      </div>
    </div>
  );
}

export function ProofCertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="chung-nhan"
      className="relative z-40 -mt-5 sm:-mt-6 overflow-hidden rounded-t-[28px] sm:rounded-t-[32px] heritage-brocade py-10 sm:py-20 shadow-[0_-20px_48px_-24px_rgba(30,20,18,0.12)]"
    >
      <SectionSpecialtyBackdrop goatSide="right" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8B151B] uppercase">
                Hồ sơ chất lượng & Pháp lý
              </p>
            </RevealBlock>
            <RevealMask delay={0.08} className="mt-2.5">
              <h2 className="text-2xl font-bold leading-[1.26] tracking-tight text-[#1E1412] sm:text-4xl sm:leading-[1.22]">
                Chứng nhận kiểm định & Uy tín thương hiệu
              </h2>
            </RevealMask>
            <RevealBlock delay={0.14}>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4B44] sm:text-base">
                Công ty TNHH Minh Nội đáp ứng đầy đủ các tiêu chuẩn quản lý an toàn thực phẩm và
                chứng nhận chất lượng để phục vụ cả khách hàng cá nhân lẫn hợp đồng quà tặng doanh
                nghiệp. Nhấn vào từng chứng nhận để xem bản rõ nét.
              </p>
            </RevealBlock>
          </div>
          <RotatingHeritageSeal className="shrink-0 self-start md:self-center" />
        </div>

        {/* 4 Chứng nhận chính thức kèm ảnh bản gốc + xem phóng to */}
        <StaggerGroup className="mt-8 sm:mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = ICONS[idx] ?? ShieldCheck;
            return (
              <StaggerItem key={cert.id}>
                <article className="group flex h-full flex-col">
                  <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <CertificateVisual
                      cert={cert}
                      Icon={Icon}
                      onOpen={setSelectedCert}
                    />
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#B57C00] uppercase">
                      Chứng nhận 0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#1E1412]">
                      {cert.code}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#8B151B]">{cert.number}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#7A6A62]">{cert.period}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A4B44]">{cert.scope}</p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>

      {/* Lightbox phóng to chứng nhận */}
      <AnimatePresence>
        {selectedCert && selectedCert.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#140D0B]/85 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.code}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-[#FAF6EE] p-3 shadow-2xl sm:p-4"
            >
              <div className="flex items-center justify-between gap-3 px-2 pb-3">
                <div className="min-w-0">
                  <p className="truncate py-0.5 text-sm font-bold leading-normal text-[#1E1412] sm:text-base">
                    {selectedCert.code}
                  </p>
                  <p className="truncate py-0.5 text-xs leading-normal text-[#8B151B]">
                    {selectedCert.number}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1E1412] shadow-sm transition-colors hover:bg-[#8B151B] hover:text-[#FAF6EE]"
                  aria-label="Đóng xem ảnh chứng nhận"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-auto rounded-2xl bg-white p-2">
                <img
                  src={selectedCert.image}
                  alt={`Bản rõ nét ${selectedCert.code}`}
                  className="mx-auto max-h-[76vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
