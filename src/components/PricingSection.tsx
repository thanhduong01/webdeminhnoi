"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Gift,
  MessageCircle,
  MessageSquare,
  Phone,
  Scale,
  ReceiptText,
  PackageCheck,
} from "lucide-react";
import {
  GIFT_ACCESSORY_SHOWCASE,
  GIFT_BOX_COMPONENTS,
  GIFT_SET_TIERS,
  SITE_CONFIG,
  WEIGHT_SKU,
  type GiftSetTier,
} from "@/lib/site-config";
import { LUXURY_EASE, RevealBlock, RevealMask } from "./MotionPrimitives";
import { SectionSpecialtyBackdrop } from "./HeritageVectors";

type PricingTab = "gift" | "weight";

/**
 * Sân khấu xoay vòng tự động (3D Orbital Showcase) trưng bày 4 thành phần hộp quà
 * Không cần kéo tay, tự xoay mượt mà và cho phép chạm trực tiếp vào từng món.
 */
function AccessoryRotaryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = GIFT_ACCESSORY_SHOWCASE.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3600);
    return () => clearInterval(timer);
  }, [paused, total]);

  const activeItem = GIFT_ACCESSORY_SHOWCASE[activeIndex];

  const getRelativeOffset = (idx: number) => {
    let diff = (idx - activeIndex + total) % total;
    if (diff > total / 2) diff -= total;
    return diff; // -1 (trái), 0 (trung tâm), 1 (phải), 2 (phía sau)
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[#F3EBDC]/90 via-[#FAF6EE] to-[#F3EBDC]/60 px-4 py-10 sm:px-8 sm:py-12 shadow-[0_24px_60px_-30px_rgba(30,20,18,0.16)]"
    >
      {/* Vòng quỹ đạo trang trí xoay nhẹ phía sau */}
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        viewBox="0 0 500 500"
        fill="none"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[440px] w-[440px] opacity-[0.14]"
        aria-hidden="true"
      >
        <circle cx="250" cy="250" r="210" stroke="#C98A00" strokeWidth="1" strokeDasharray="5 9" />
        <circle cx="250" cy="250" r="155" stroke="#8B151B" strokeWidth="1" strokeDasharray="3 10" />
      </motion.svg>

      <div className="relative z-10 text-center">
        <span className="text-[11px] font-bold tracking-[0.16em] text-[#8B151B] uppercase">
          Cận cảnh từng thành phần trong bộ quà
        </span>
        <h3 className="mt-2 text-xl font-bold text-[#1E1412] sm:text-2xl">
          Đồng bộ chỉn chu từ hộp quà đến phụ kiện thưởng thức
        </h3>
      </div>

      {/* Sân khấu xoay 3D 5 thẻ ảnh (gồm cả lọ sốt đậu tương) */}
      <div className="relative z-10 mx-auto mt-8 h-[210px] sm:h-[310px] max-w-4xl overflow-hidden">
        {GIFT_ACCESSORY_SHOWCASE.map((item, idx) => {
          const offset = getRelativeOffset(idx);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;

          const x = isCenter
            ? "0%"
            : isLeft
              ? "-62%"
              : isRight
                ? "62%"
                : offset < 0
                  ? "-96%"
                  : "96%";
          const scale = isCenter ? 1 : isLeft || isRight ? 0.78 : 0.56;
          const rotate = isCenter ? 0 : isLeft ? -6 : isRight ? 6 : 0;
          const opacity = isCenter ? 1 : isLeft || isRight ? 0.65 : 0;
          const zIndex = isCenter ? 30 : isLeft || isRight ? 20 : 10;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              animate={{ x, scale, rotate, opacity, zIndex }}
              transition={{ type: "spring", stiffness: 210, damping: 26 }}
              style={{
                left: "50%",
                top: "50%",
                translateX: "-50%",
                translateY: "-50%",
              }}
              aria-label={`Xem ${item.title}`}
              className="absolute w-[210px] sm:w-[340px] cursor-pointer focus:outline-none"
            >
              <div
                className={`overflow-hidden rounded-3xl transition-shadow duration-500 ${
                  isCenter
                    ? "shadow-[0_30px_64px_-22px_rgba(30,20,18,0.34)] ring-2 ring-[#C98A00]/50"
                    : "shadow-[0_18px_36px_-18px_rgba(30,20,18,0.2)]"
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#1E1412]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mô tả món đang ở trung tâm + điều hướng mượt */}
      <div className="relative z-10 mx-auto mt-5 max-w-lg text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
          >
            <span className="text-[11px] font-bold tracking-[0.14em] text-[#B57C00] uppercase">
              0{activeIndex + 1} / 0{total} • {activeItem.subtitle}
            </span>
            <h4 className="mt-1 text-lg font-bold text-[#1E1412]">{activeItem.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5A4B44]">
              {activeItem.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
            aria-label="Phụ kiện trước"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1E1412] shadow-sm transition-colors hover:bg-[#8B151B] hover:text-[#FAF6EE] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {GIFT_ACCESSORY_SHOWCASE.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={item.title}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? "w-7 bg-[#8B151B]" : "w-2 bg-[#D8C39E] hover:bg-[#C98A00]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
            aria-label="Phụ kiện tiếp theo"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1E1412] shadow-sm transition-colors hover:bg-[#8B151B] hover:text-[#FAF6EE] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<PricingTab>("gift");
  const [selectedTier, setSelectedTier] = useState<GiftSetTier>(GIFT_SET_TIERS[1]);
  const [copied, setCopied] = useState(false);

  const safeCopyMessage = async () => {
    const msg =
      activeTab === "gift"
        ? `Chào Dê Minh Nội, tôi quan tâm ${selectedTier.name} (${selectedTier.weightRange} — ${selectedTier.priceNoVat} chưa VAT / ${selectedTier.priceWithVat} đã gồm VAT). Nhờ tư vấn phương án theo số lượng dự kiến, khu vực giao và ngày nhận hàng.`
        : `Chào Dê Minh Nội, tôi quan tâm Đùi dê hun khói nguyên chiếc bán theo cân (${WEIGHT_SKU.pricePerKg}/kg, đã gồm VAT, tặng sốt chấm, không hộp & phụ kiện). Nhờ tư vấn đặt hàng.`;
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback im lặng nếu trình duyệt chặn clipboard
    }
  };

  return (
    <section
      id="bang-gia"
      className="relative z-30 -mt-5 sm:-mt-6 overflow-hidden rounded-t-[28px] sm:rounded-t-[32px] heritage-paper py-10 sm:py-20 shadow-[0_-20px_48px_-24px_rgba(30,20,18,0.12)]"
    >
      <SectionSpecialtyBackdrop goatSide="left" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề & Bộ chuyển Tab */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8B151B] uppercase">
                Bảng giá & Quy cách sản phẩm
              </p>
            </RevealBlock>
            <RevealMask delay={0.08} className="mt-2.5">
              <h2 className="text-2xl font-bold leading-[1.26] tracking-tight text-[#1E1412] sm:text-4xl sm:leading-[1.22]">
                Hai hình thức phục vụ rõ ràng từng quy cách
              </h2>
            </RevealMask>
            <RevealBlock delay={0.14}>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4B44] sm:text-base">
                Chọn bộ{" "}
                <strong className="font-semibold text-[#1E1412]">
                  Hộp quà biếu S/M/L/XL
                </strong>{" "}
                đủ phụ kiện sang trọng để biếu tặng & trình duyệt doanh nghiệp, hoặc chọn{" "}
                <strong className="font-semibold text-[#1E1412]">
                  Đùi nguyên chiếc theo cân
                </strong>{" "}
                cho bữa tiệc gia đình.
              </p>
            </RevealBlock>
          </div>

          {/* Tab Switcher tối ưu mobile 2 cột gọn gàng + pill ngang trên desktop */}
          <div
            role="tablist"
            aria-label="Chọn nhóm bảng giá"
            className="relative grid grid-cols-2 sm:inline-flex w-full sm:w-auto rounded-2xl sm:rounded-full bg-[#F3EBDC] p-1.5 shadow-inner"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "gift"}
              onClick={() => setActiveTab("gift")}
              className={`relative inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl sm:rounded-full px-3 py-2.5 sm:px-5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "gift" ? "text-[#FAF6EE]" : "text-[#5A4B44] hover:text-[#1E1412]"
              }`}
            >
              {activeTab === "gift" && (
                <motion.span
                  layoutId="pricingActiveTab"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl sm:rounded-full bg-[#8B151B] shadow-sm"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Gift className="h-4 w-4 shrink-0" />
                <span>Hộp Quà Biếu</span>
              </span>
              <span
                className={`relative z-10 text-[10px] sm:text-xs font-medium ${
                  activeTab === "gift" ? "text-[#F2C14E]" : "text-[#8B151B]/80"
                }`}
              >
                (S / M / L / XL)
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "weight"}
              onClick={() => setActiveTab("weight")}
              className={`relative inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl sm:rounded-full px-3 py-2.5 sm:px-5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "weight" ? "text-[#FAF6EE]" : "text-[#5A4B44] hover:text-[#1E1412]"
              }`}
            >
              {activeTab === "weight" && (
                <motion.span
                  layoutId="pricingActiveTab"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl sm:rounded-full bg-[#8B151B] shadow-sm"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Scale className="h-4 w-4 shrink-0" />
                <span>Mua Theo Cân</span>
              </span>
              <span
                className={`relative z-10 text-[10px] sm:text-xs font-medium ${
                  activeTab === "weight" ? "text-[#F2C14E]" : "text-[#8B151B]/80"
                }`}
              >
                (1,8tr/kg)
              </span>
            </button>
          </div>
        </div>

        {/* Nội dung 2 Tab */}
        <AnimatePresence mode="wait">
          {activeTab === "gift" ? (
            <motion.div
              key="gift-tab"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              className="mt-8 sm:mt-10 space-y-10 sm:space-y-12"
            >
              <div className="grid gap-8 lg:grid-cols-12 items-start">
                {/* Bảng giá chuẩn xác: dạng thẻ tối ưu trên mobile + bảng đầy đủ trên desktop */}
                <div className="min-w-0 lg:col-span-8">
                  {/* Mobile Card View (< md): không bao giờ tràn ngang */}
                  <div className="space-y-3 md:hidden">
                    {GIFT_SET_TIERS.map((tier) => {
                      const isSelected = selectedTier.id === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedTier(tier)}
                          className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#FAF3E3] ring-2 ring-[#8B151B] shadow-md"
                              : "bg-white shadow-[0_12px_30px_-18px_rgba(30,20,18,0.16)]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                                  isSelected
                                    ? "bg-[#8B151B] text-[#FAF6EE]"
                                    : "bg-[#F3EBDC] text-[#1E1412]"
                                }`}
                              >
                                {tier.id}
                              </span>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-bold text-sm text-[#1E1412]">
                                    {tier.name}
                                  </span>
                                  {tier.recommended && (
                                    <span className="rounded-full bg-[#E5A800]/25 px-2 py-0.5 text-[10px] font-bold text-[#8B151B]">
                                      Phổ biến
                                    </span>
                                  )}
                                </div>
                                <div className="mt-0.5 text-xs text-[#5A4B44]">
                                  <span className="font-semibold text-[#8B151B] tabular-nums">
                                    {tier.weightRange}
                                  </span>{" "}
                                  • {tier.servingEstimate}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3.5 grid grid-cols-2 gap-3 border-t border-[#E3D7C3]/70 pt-3">
                            <div>
                              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5A4B44]">
                                Giá chưa VAT
                              </span>
                              <span className="mt-0.5 block text-base font-bold text-[#1E1412] tabular-nums">
                                {tier.priceNoVat}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5A4B44]">
                                Giá có VAT
                              </span>
                              <span className="mt-0.5 block text-base font-extrabold text-[#8B151B] tabular-nums">
                                {tier.priceWithVat}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Desktop & Tablet Table View (>= md) */}
                  <div className="hidden md:block overflow-x-auto rounded-3xl bg-white shadow-[0_24px_60px_-28px_rgba(30,20,18,0.14)]">
                    <table className="w-full min-w-[600px] border-collapse text-left">
                      <thead>
                        <tr className="bg-[#8B151B] text-[#FAF6EE]">
                          <th className="px-5 py-4 text-xs font-bold tracking-wider uppercase">
                            Size
                          </th>
                          <th className="px-5 py-4 text-xs font-bold tracking-wider uppercase">
                            Tên sản phẩm & Trọng lượng
                          </th>
                          <th className="px-4 py-4 text-xs font-bold tracking-wider uppercase text-center">
                            ĐVT
                          </th>
                          <th className="px-5 py-4 text-xs font-bold tracking-wider uppercase text-right">
                            Giá chưa VAT
                          </th>
                          <th className="px-5 py-4 text-xs font-bold tracking-wider uppercase text-right">
                            Giá có VAT
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0E7D8]">
                        {GIFT_SET_TIERS.map((tier) => {
                          const isSelected = selectedTier.id === tier.id;
                          return (
                            <tr
                              key={tier.id}
                              onClick={() => setSelectedTier(tier)}
                              className={`cursor-pointer transition-colors ${
                                isSelected ? "bg-[#FAF3E3]" : "bg-white hover:bg-[#FAF6EE]/70"
                              }`}
                            >
                              <td className="px-5 py-4">
                                <span
                                  className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold transition-colors ${
                                    isSelected
                                      ? "text-[#FAF6EE]"
                                      : "bg-[#F3EBDC] text-[#1E1412]"
                                  }`}
                                >
                                  {isSelected && (
                                    <motion.span
                                      layoutId="activeSizeBadge"
                                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                      className="absolute inset-0 rounded-full bg-[#8B151B]"
                                    />
                                  )}
                                  <span className="relative z-10">{tier.id}</span>
                                </span>
                              </td>
                              <td className="px-5 py-4">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-bold text-[#1E1412]">{tier.name}</span>
                                  {tier.recommended && (
                                    <span className="rounded-full bg-[#E5A800]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#8B151B]">
                                      Phổ biến nhất
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5A4B44]">
                                  <span className="font-semibold text-[#8B151B] tabular-nums">
                                    {tier.weightRange}
                                  </span>
                                  <span>•</span>
                                  <span>{tier.servingEstimate}</span>
                                </div>
                              </td>
                              <td className="px-4 py-4 text-center text-sm font-medium text-[#5A4B44]">
                                {tier.unit}
                              </td>
                              <td className="px-5 py-4 text-right text-base font-bold text-[#1E1412] tabular-nums">
                                {tier.priceNoVat}
                              </td>
                              <td className="px-5 py-4 text-right text-base font-extrabold text-[#8B151B] tabular-nums">
                                {tier.priceWithVat}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Thành phần đi kèm — thoáng, không đóng hộp cứng */}
                  <div className="mt-8 pt-6 border-t border-[#E3D7C3]">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#8B151B] uppercase">
                      <PackageCheck className="h-4 w-4" />
                      <span>Trọn bộ phụ kiện bên trong mỗi hộp quà S / M / L / XL</span>
                    </div>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {GIFT_BOX_COMPONENTS.map((comp, idx) => (
                        <div key={comp.title} className="space-y-1">
                          <span className="text-[11px] font-bold text-[#B57C00] tabular-nums">
                            0{idx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-[#1E1412]">{comp.title}</h4>
                          <p className="text-xs leading-relaxed text-[#5A4B44]">{comp.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Cột chi tiết lựa chọn & CTA tư vấn trực tiếp */}
                <div className="min-w-0 lg:col-span-4">
                  <div className="rounded-3xl bg-[#F3EBDC]/90 p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(30,20,18,0.14)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedTier.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: LUXURY_EASE }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold tracking-[0.14em] text-[#8B151B] uppercase">
                            Quy cách đang chọn
                          </span>
                          <span className="rounded-full bg-[#8B151B] px-3 py-0.5 text-xs font-bold text-[#FAF6EE]">
                            Size {selectedTier.id}
                          </span>
                        </div>
                        <h3 className="mt-3 text-xl font-bold text-[#1E1412]">
                          {selectedTier.name}
                        </h3>
                        <p className="mt-1 text-sm text-[#5A4B44]">{selectedTier.suitability}</p>

                        {/* Thước đo trọng lượng hoạt họa */}
                        <div className="mt-4 rounded-2xl bg-[#FAF6EE] px-4 py-3">
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#5A4B44]">
                            <span>Trọng lượng ước tính</span>
                            <span className="font-bold text-[#8B151B] tabular-nums">
                              {selectedTier.weightRange}
                            </span>
                          </div>
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E3D7C3]">
                            <motion.div
                              initial={false}
                              animate={{
                                width:
                                  selectedTier.id === "S"
                                    ? "55%"
                                    : selectedTier.id === "M"
                                      ? "70%"
                                      : selectedTier.id === "L"
                                        ? "86%"
                                        : "100%",
                              }}
                              transition={{ type: "spring", stiffness: 260, damping: 28 }}
                              className="h-full rounded-full bg-gradient-to-r from-[#C98A00] to-[#8B151B]"
                            />
                          </div>
                          <span className="mt-1.5 block text-[11px] text-[#5A4B44]">
                            {selectedTier.servingEstimate}
                          </span>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#D8C39E]/70 py-4">
                          <div>
                            <span className="block text-[11px] font-medium text-[#5A4B44] uppercase">
                              Giá chưa VAT
                            </span>
                            <span className="mt-0.5 block text-lg font-bold text-[#1E1412] tabular-nums">
                              {selectedTier.priceNoVat}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[11px] font-medium text-[#5A4B44] uppercase">
                              Giá có VAT
                            </span>
                            <span className="mt-0.5 block text-lg font-extrabold text-[#8B151B] tabular-nums">
                              {selectedTier.priceWithVat}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#5A4B44]">
                      <ReceiptText className="mt-0.5 h-4 w-4 shrink-0 text-[#8B151B]" />
                      <span>
                        Đơn hàng doanh nghiệp vui lòng cung cấp{" "}
                        <strong className="text-[#1E1412]">
                          số lượng dự kiến, khu vực giao và ngày cần nhận
                        </strong>{" "}
                        để Minh Nội tư vấn quy cách, hóa đơn VAT và lịch giao phù hợp.
                      </span>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      <a
                        href={SITE_CONFIG.zaloUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#8B151B] px-4 py-3 text-sm font-semibold text-[#FAF6EE] shadow-sm transition-colors hover:bg-[#680E13]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Nhắn Zalo tư vấn ngay
                      </a>
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={SITE_CONFIG.messengerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2.5 text-xs font-semibold text-[#1E1412] shadow-sm transition-colors hover:bg-[#1E1412] hover:text-[#FAF6EE]"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          Messenger
                        </a>
                        <a
                          href={`tel:${SITE_CONFIG.hotlineRaw}`}
                          className="flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2.5 text-xs font-semibold text-[#8B151B] shadow-sm transition-colors hover:bg-[#8B151B] hover:text-[#FAF6EE] tabular-nums"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {SITE_CONFIG.hotlineDisplay}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={safeCopyMessage}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF6EE]/85 px-3 py-2 text-xs font-medium text-[#5A4B44] transition-colors hover:bg-white hover:text-[#1E1412] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                            Đã sao chép mẫu tin nhắn Size {selectedTier.id}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Sao chép nội dung hỏi Size {selectedTier.id}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Khối xoay vòng tự động 4 phụ kiện hộp quà */}
              <AccessoryRotaryShowcase />
            </motion.div>
          ) : (
            /* TAB 2: MUA THEO CÂN — 1.800.000Đ/KG */
            <motion.div
              key="weight-tab"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              className="mt-10 grid gap-10 lg:grid-cols-12 items-center"
            >
              <div className="min-w-0 lg:col-span-7 rounded-3xl bg-white p-6 sm:p-10 shadow-[0_24px_60px_-28px_rgba(30,20,18,0.14)]">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EBDC] px-3.5 py-1 text-xs font-bold tracking-wider text-[#8B151B] uppercase">
                  Thưởng thức tại gia • Liên hoan • Mâm cỗ Tết
                </div>

                <h3 className="mt-4 text-2xl font-bold text-[#1E1412] sm:text-3xl">
                  {WEIGHT_SKU.title}
                </h3>
                <p className="mt-2 text-sm text-[#5A4B44]">{WEIGHT_SKU.subtitle}</p>

                <div className="mt-6 flex flex-wrap items-baseline gap-2 border-y border-[#E3D7C3]/70 py-6">
                  <span className="text-4xl font-extrabold text-[#8B151B] sm:text-5xl tabular-nums">
                    {WEIGHT_SKU.pricePerKg}
                  </span>
                  <span className="text-lg font-semibold text-[#5A4B44]">
                    {WEIGHT_SKU.unitLabel}
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
                    <Check className="h-3.5 w-3.5" />
                    {WEIGHT_SKU.vatNote}
                  </span>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#FAF6EE] p-4">
                    <span className="block text-xs font-bold text-[#8B151B] uppercase">
                      Quyền lợi đi kèm
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-[#1E1412]">
                      {WEIGHT_SKU.bonusNote}
                    </p>
                    <p className="mt-1 text-xs text-[#5A4B44]">
                      Sản phẩm nguyên chiếc hút chân không kín, giữ nguyên chất lượng từ xưởng.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF6EE] p-4">
                    <span className="block text-xs font-bold text-[#5A4B44] uppercase">
                      Lưu ý quy cách
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-[#1E1412]">
                      {WEIGHT_SKU.exclusionNote}
                    </p>
                    <p className="mt-1 text-xs text-[#5A4B44]">
                      Phù hợp mua thưởng thức tại nhà; nếu cần biếu tặng trang trọng, vui lòng chọn
                      tab Hộp Quà Biếu.
                    </p>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                  <a
                    href={SITE_CONFIG.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#8B151B] px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] shadow-sm transition-colors hover:bg-[#680E13]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Đặt theo cân qua Zalo
                  </a>
                  <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                    <a
                      href={SITE_CONFIG.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F3EBDC] px-4 py-3 text-xs sm:text-sm sm:px-5 font-semibold text-[#1E1412] transition-colors hover:bg-[#1E1412] hover:text-[#FAF6EE]"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0" />
                      <span>Messenger</span>
                    </a>
                    <a
                      href={`tel:${SITE_CONFIG.hotlineRaw}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FAF6EE] px-4 py-3 text-xs sm:text-sm sm:px-5 font-semibold text-[#8B151B] transition-colors hover:bg-[#8B151B] hover:text-[#FAF6EE] tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>{SITE_CONFIG.hotlineDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Hình ảnh thực tế bản bán theo cân — bo tròn thoáng không đóng khung cứng */}
              <div className="min-w-0 lg:col-span-5 grid gap-4">
                <div className="group overflow-hidden rounded-3xl shadow-[0_22px_50px_-22px_rgba(30,20,18,0.22)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src="/images/vacuum-leg.jpg"
                      alt="Đùi dê hun khói nguyên chiếc đóng gói hút chân không"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="group overflow-hidden rounded-2xl shadow-[0_18px_40px_-20px_rgba(30,20,18,0.2)]">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="/images/dipping-sauce.jpg"
                        alt="Sốt chấm tương nếp sạch tặng kèm"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                  <div className="group overflow-hidden rounded-2xl shadow-[0_18px_40px_-20px_rgba(30,20,18,0.2)]">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="/images/sliced-plate.jpg"
                        alt="Đĩa thịt dê hun khói thái lát thưởng thức"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#5A4B44] text-center">
                  Đùi nguyên chiếc hút chân không + Tặng kèm chai tương nếp sạch
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
