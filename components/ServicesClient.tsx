"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Info, MapPin, Sparkles } from "lucide-react";
import { Branch, ServiceAudience, ServiceItem } from "@/lib/types";

const CATEGORY_TABS: { id: "all" | ServiceAudience; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "women", label: "Women's Services" },
  { id: "men", label: "Men's Services" },
  { id: "skincare", label: "Skin Care" },
  { id: "haircare", label: "Hair Care" },
];

export function ServicesClient({
  services,
  branches,
  initialCategory = "all",
}: {
  services: ServiceItem[];
  branches: Branch[];
  initialCategory?: string;
}) {
  const validInitial = CATEGORY_TABS.some((c) => c.id === initialCategory)
    ? (initialCategory as "all" | ServiceAudience)
    : "all";

  const [category, setCategory] = useState<"all" | ServiceAudience>(validInitial);
  const [branchFilter, setBranchFilter] = useState<string>("all");

  const operationalBranches = branches.filter((b) => b.status === "operational");

  const filtered = useMemo(() => {
    return services.filter((service) => {
      const catMatch = category === "all" || service.category === category;
      const branchMatch =
        branchFilter === "all" ||
        service.availableBranchIds.includes(branchFilter);
      return catMatch && branchMatch;
    });
  }, [services, category, branchFilter]);

  return (
    <div className="space-y-10">
      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-[#D4AF62]/20 bg-[#141414]/85 p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] text-[#090909] font-semibold"
                    : "border border-[#D4AF62]/25 bg-[#090909] text-[#B8B2A8] hover:text-[#F1D99B]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="service-branch-filter"
            className="text-[11px] uppercase tracking-wider text-[#B8B2A8] shrink-0"
          >
            Branch:
          </label>
          <select
            id="service-branch-filter"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="rounded-full border border-[#D4AF62]/30 bg-[#090909] px-4 py-2 text-xs text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
          >
            <option value="all">All Operational Branches</option>
            {operationalBranches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notice about editable prices/branch verification */}
      <div className="rounded-xl border border-[#D4AF62]/25 bg-[#141414]/70 p-4 flex items-start gap-3 text-xs text-[#B8B2A8]">
        <Info className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
        <p>
          Promotional prices sourced from supplied flyers are shown explicitly.
          Base menu prices, durations, and branch-specific service availability
          can be edited or verified by management in the{" "}
          <Link href="/admin" className="text-[#F1D99B] underline">
            Management CMS
          </Link>
          .
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((service) => {
          const branchNames = operationalBranches
            .filter((b) => service.availableBranchIds.includes(b.id))
            .map((b) => b.name);

          return (
            <article
              key={service.id}
              className="luxury-surface rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#D4AF62]/40 bg-[#090909]/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F1D99B]">
                    {service.categoryLabel}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h2 className="font-editorial text-xl text-[#FFFFFF]">
                    {service.name}
                  </h2>
                  <p className="text-sm text-[#B8B2A8] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2 space-y-2 text-xs">
                    <div className="flex items-center justify-between border-b border-[#D4AF62]/15 pb-2">
                      <span className="text-[#B8B2A8] flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-[#D4AF62]" />
                        Price
                      </span>
                      <span className="font-semibold text-[#F1D99B]">
                        {service.priceLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#D4AF62]/15 pb-2">
                      <span className="text-[#B8B2A8] flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#D4AF62]" />
                        Duration
                      </span>
                      <span className="text-[#F7F1E8]/85">
                        {service.durationLabel}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 pt-1 text-[#B8B2A8]">
                      <MapPin className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                      <span>
                        {service.availabilityVerified
                          ? `Available at: ${branchNames.join(", ")}`
                          : `Listed branches (confirm at desk): ${branchNames.join(", ")}`}
                      </span>
                    </div>
                  </div>

                  {service.managementNote && (
                    <p className="text-[11px] text-[#D4AF62]/90 bg-[#090909]/70 rounded-lg p-2.5 border border-[#D4AF62]/20">
                      {service.managementNote}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.name)}${
                    branchFilter !== "all" ? `&branch=${branchFilter}` : ""
                  }`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] hover:brightness-105 transition-all"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book Now</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
