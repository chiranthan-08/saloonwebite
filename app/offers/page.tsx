import type { Metadata } from "next";
import { getCmsData, isOfferActive } from "@/lib/store";
import { OffersClient } from "@/components/OffersClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Special Offers",
  description:
    "Explore Beauty Trendz Bengaluru promotional offers: Women's Haircut package ₹299, Men's Grooming ₹149, Silver Hydra Facial ₹999, Keratin treatment ₹3,999, and branch launch offers.",
};

export default async function OffersPage() {
  const cms = await getCmsData();
  const activeOffers = cms.offers.filter((offer) => isOfferActive(offer));

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-[#F7F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
            Special Offers &amp; Seasonal Campaigns
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFFFFF]">
            Curated Salon Promotions
          </h1>
          <p className="text-base text-[#B8B2A8]">
            Transparent promotional packages across Beauty Trendz Bengaluru—with
            branch eligibility, expiry automation, and terms managed centrally.
          </p>
        </header>

        <OffersClient
          offers={activeOffers}
          branches={cms.branches}
          tiers={cms.privilegeTiers}
        />
      </div>
    </div>
  );
}
