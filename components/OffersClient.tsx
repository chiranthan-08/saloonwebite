"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Crown, Info, MapPin, Sparkles, Tag } from "lucide-react";
import { Branch, OfferItem, PrivilegeTier } from "@/lib/types";
import { trackEvent } from "@/lib/analytics-client";

export function OffersClient({
  offers,
  branches,
  tiers,
}: {
  offers: OfferItem[];
  branches: Branch[];
  tiers: PrivilegeTier[];
}) {
  const operational = branches.filter((b) => b.status === "operational");
  const [branchFilter, setBranchFilter] = useState("all");

  const filteredOffers = useMemo(() => {
    if (branchFilter === "all") return offers;
    return offers.filter((o) => o.eligibleBranchIds.includes(branchFilter));
  }, [offers, branchFilter]);

  return (
    <div className="space-y-12">
      {/* Branch Filter + Transparency Callout */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-[#D4AF62]/25 bg-[#141414]/90 p-5">
        <div className="flex items-start gap-3 text-xs text-[#B8B2A8] max-w-2xl">
          <Info className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
          <p>
            Expired offers are automatically hidden using configured expiry
            dates. The 50% grand-opening promotion is kept strictly separate from
            general welcome coupon notes until management confirms combined
            terms.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <label
            htmlFor="offers-branch-filter"
            className="text-[11px] uppercase tracking-wider text-[#B8B2A8]"
          >
            Filter Branch:
          </label>
          <select
            id="offers-branch-filter"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="rounded-full border border-[#D4AF62]/35 bg-[#090909] px-4 py-2 text-xs text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
          >
            <option value="all">All Offers</option>
            {operational.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Offer Cards */}
      {filteredOffers.length === 0 ? (
        <div className="luxury-surface rounded-2xl p-10 text-center space-y-3">
          <Tag className="h-8 w-8 text-[#D4AF62] mx-auto" />
          <h2 className="font-editorial text-2xl text-[#FFFFFF]">
            No Active Offers Match This Filter
          </h2>
          <p className="text-sm text-[#B8B2A8]">
            Select &ldquo;All Offers&rdquo; or enquire directly with the branch desk.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOffers.map((offer) => (
            <article
              key={offer.id}
              onMouseEnter={() =>
                trackEvent("offer_view", offer.title, offer.eligibleBranchIds[0])
              }
              className="burgundy-glow-surface rounded-3xl p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A82337]/40 border border-[#D4AF62]/45 px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F1D99B]">
                    <Sparkles className="h-3 w-3" />
                    {offer.badge}
                  </span>
                  <span className="font-editorial text-3xl font-bold text-[#F1D99B]">
                    {offer.priceLabel}
                  </span>
                </div>

                <div>
                  <h2 className="font-editorial text-2xl text-[#FFFFFF]">
                    {offer.title}
                  </h2>
                  <p className="text-xs text-[#D4AF62] mt-1">{offer.subtitle}</p>
                </div>

                <div className="rounded-xl border border-[#D4AF62]/20 bg-[#090909]/70 p-4 space-y-2 text-xs">
                  <p className="text-[#F1D99B] flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                    <span>
                      <strong>Eligibility:</strong> {offer.eligibilityLabel}
                    </span>
                  </p>
                  <p className="text-[#B8B2A8]">
                    <strong>Validity Window:</strong>{" "}
                    {offer.expiresAt
                      ? `Valid until ${new Date(offer.expiresAt).toLocaleDateString("en-IN")}`
                      : "Validity dates pending management confirmation"}
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-[#B8B2A8]">
                  {offer.terms.map((term, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <Link
                  href={`/contact?branch=${
                    offer.eligibleBranchIds.length === 1
                      ? offer.eligibleBranchIds[0]
                      : ""
                  }&service=${encodeURIComponent(offer.title)}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] hover:brightness-105 transition-all"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book or Enquire About This Offer</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Privilege Club Membership Strip */}
      <section className="luxury-surface rounded-3xl p-7 sm:p-9 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF62] inline-flex items-center gap-1.5">
              <Crown className="h-3.5 w-3.5" />
              Privilege Club Memberships
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#FFFFFF]">
              Silver (₹99) · Gold (₹499) · Diamond (₹999)
            </h2>
          </div>
          <Link
            href="/privilege-club"
            className="inline-flex items-center justify-center rounded-full border border-[#D4AF62]/50 bg-[#090909] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F1D99B] hover:bg-[#D4AF62] hover:text-[#090909] transition-all self-start"
          >
            Explore Privilege Club
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="rounded-2xl border border-[#D4AF62]/20 bg-[#090909]/70 p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-editorial text-base text-[#F7F1E8]">
                  {tier.name}
                </p>
                <p className="text-[11px] text-[#B8B2A8]">{tier.tagline}</p>
              </div>
              <span className="font-editorial text-xl text-[#F1D99B]">
                ₹{tier.priceInr}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
