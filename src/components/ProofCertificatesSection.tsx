"use client";

import React from "react";
import { Award, FileCheck2, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/site-config";
import { RotatingHeritageSeal, SectionSpecialtyBackdrop } from "./HeritageVectors";
import { RevealBlock, RevealMask, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const ICONS = [ShieldCheck, Award, FileCheck2];

function CertificateMockupVisual({
  code,
  number,
  period,
  slotCode,
  image,
  Icon,
}: {
  code: string;
  number: string;
  period: string;
  slotCode: string;
  image: string | null;
  Icon: typeof ShieldCheck;
}) {
  if (image) {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white shadow-[0_20px_48px_-20px_rgba(30,20,18,0.2)]">
        <img src={image} alt={code} className="h-full w-full object-cover" />
      </div>
    );
  }

  // Mockup giấy chứng nhận thanh lịch để tạm, sẵn sàng thay ảnh thật theo mã slotCode
  return (
    <div className="relative flex aspect-[3/4] w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F3EBDC] p-6 text-center shadow-[0_22px_50px_-24px_rgba(30,20,18,0.18)]">
      {/* Họa tiết nền chìm nhẹ */}
      <svg
        viewBox="0 0 240 320"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        aria-hidden="true"
      >
        <circle cx="120" cy="150" r="88" stroke="#C98A00" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="120" cy="150" r="66" stroke="#8B151B" strokeWidth="0.8" />
        <path d="M24 24 H216 V296 H24 Z" stroke="#C98A00" strokeWidth="0.8" strokeOpacity="0.7" />
      </svg>

      <div className="relative z-10 flex w-full items-center justify-between text-[10px] font-bold tracking-[0.16em] text-[#B57C00] uppercase">
        <span>Hồ sơ bản gốc</span>
        <span className="rounded-full bg-[#8B151B]/10 px-2.5 py-0.5 text-[#8B151B]">
          {slotCode}
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8B151B]/8 text-[#8B151B]">
          <Icon className="h-7 w-7" strokeWidth={1.6} />
        </div>
        <span className="mt-4 text-[10px] font-semibold tracking-[0.2em] text-[#5A4B44] uppercase">
          Giấy chứng nhận
        </span>
        <p className="mt-1.5 text-lg font-extrabold text-[#1E1412] leading-snug">{code}</p>
        <div className="my-3 h-px w-12 bg-[#C98A00]/60" />
        <p className="text-xs font-semibold text-[#8B151B]">{number}</p>
        <p className="mt-1 text-[11px] text-[#5A4B44]">Công ty TNHH Minh Nội</p>
      </div>

      <div className="relative z-10 w-full border-t border-[#E3D7C3]/80 pt-3 text-[11px] text-[#5A4B44]">
        {period}
      </div>
    </div>
  );
}

export function ProofCertificatesSection() {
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
              <h2 className="text-2xl font-bold tracking-tight text-[#1E1412] sm:text-4xl">
                Chứng nhận kiểm định & Uy tín thương hiệu
              </h2>
            </RevealMask>
            <RevealBlock delay={0.14}>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4B44] sm:text-base">
                Công ty TNHH Minh Nội đáp ứng đầy đủ các tiêu chuẩn quản lý an toàn thực phẩm và
                chứng nhận chất lượng để phục vụ cả khách hàng cá nhân lẫn hợp đồng quà tặng doanh
                nghiệp.
              </p>
            </RevealBlock>
          </div>
          <RotatingHeritageSeal className="shrink-0 self-start md:self-center" />
        </div>

        {/* 3 Chứng nhận kèm vị trí ảnh chứng nhận (mockup tạm để thay ảnh thật) */}
        <StaggerGroup className="mt-8 sm:mt-12 grid gap-8 md:grid-cols-3 lg:gap-12">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = ICONS[idx] ?? ShieldCheck;
            return (
              <StaggerItem key={cert.code}>
                <article className="group flex h-full flex-col">
                  <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <CertificateMockupVisual
                      code={cert.code}
                      number={cert.number}
                      period={cert.period}
                      slotCode={cert.slotCode}
                      image={cert.image}
                      Icon={Icon}
                    />
                  </div>

                  <div className="mt-6">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#B57C00] uppercase">
                      Chứng nhận 0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 text-xl font-bold text-[#1E1412]">{cert.code}</h3>
                    <p className="mt-1 text-xs font-semibold text-[#8B151B]">{cert.number}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A4B44]">{cert.scope}</p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
