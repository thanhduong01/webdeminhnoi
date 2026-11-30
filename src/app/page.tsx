import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SeasonalStorySection } from "@/components/SeasonalStorySection";
import { CraftsmanshipSection } from "@/components/CraftsmanshipSection";
import { PricingSection } from "@/components/PricingSection";
import { ProofCertificatesSection } from "@/components/ProofCertificatesSection";
import { UsageGuideSection } from "@/components/UsageGuideSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col pb-14 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SeasonalStorySection />
        <CraftsmanshipSection />
        <PricingSection />
        <ProofCertificatesSection />
        <UsageGuideSection />
      </main>
      <ContactFooter />
    </div>
  );
}
