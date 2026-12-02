"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Navigation,
  MessageCircle,
  Calendar,
  Clock,
  Star,
  Info,
} from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import { Branch } from "@/lib/types";
import { buildWhatsAppUrl, formatTelUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics-client";

export function BranchesClient({
  branches,
  showUpcoming,
}: {
  branches: Branch[];
  showUpcoming: boolean;
}) {
  const operational = branches.filter((b) => b.status === "operational");
  const upcoming = branches.filter((b) => b.status === "upcoming");
  const [selectedId, setSelectedId] = useState<string>(operational[0]?.id || "");

  const selectedBranch =
    operational.find((b) => b.id === selectedId) || operational[0];

  const handleSelectBranch = (branch: Branch) => {
    setSelectedId(branch.id);
    trackEvent("branch_select", `Branch Finder - ${branch.name}`, branch.id);
  };

  const mapQuery = selectedBranch
    ? encodeURIComponent(
        `Beauty Trendz Unisex Salon ${selectedBranch.name} ${selectedBranch.landmark} Bengaluru`
      )
    : encodeURIComponent("Bengaluru Karnataka");

  return (
    <div className="space-y-14">
      {/* Interactive Branch Finder */}
      {selectedBranch && (
        <section className="luxury-surface rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#D4AF62]/20">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF62]">
                Interactive Branch Finder
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#FFFFFF]">
                Select Your Nearest Salon
              </h2>
              <p className="text-xs text-[#B8B2A8]">
                Click a branch below to inspect contact details, map directions,
                and branch-specific booking options.
              </p>
            </div>

            <div className="space-y-2.5">
              {operational.map((branch) => {
                const active = branch.id === selectedBranch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => handleSelectBranch(branch)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all ${
                      active
                        ? "border-[#D4AF62] bg-[#D4AF62]/12 shadow-lg"
                        : "border-[#D4AF62]/15 bg-[#090909]/65 hover:border-[#D4AF62]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial text-lg text-[#F7F1E8]">
                        {branch.name}
                      </span>
                      {branch.googleRating && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#F1D99B]">
                          <Star className="h-3 w-3 fill-[#D4AF62] text-[#D4AF62]" />
                          {branch.googleRating}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#D4AF62] mt-1">
                      {branch.landmark}
                    </p>
                    <p className="text-xs text-[#B8B2A8] mt-1">{branch.phone}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between bg-[#090909]/80">
            {/* Embedded Map Lookup */}
            <div className="relative h-72 sm:h-80 w-full bg-[#141414] border-b border-[#D4AF62]/20">
              <iframe
                title={`Map for Beauty Trendz ${selectedBranch.name}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                className="h-full w-full border-0 grayscale contrast-125 opacity-85"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#D4AF62]/35 bg-[#090909]/90 px-3 py-1 text-[11px] text-[#F1D99B]">
                Landmark Search: {selectedBranch.name}
              </div>
            </div>

            {/* Selected Branch Action Strip */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-editorial text-2xl text-[#FFFFFF]">
                    Beauty Trendz — {selectedBranch.name}
                  </h3>
                  <p className="text-sm text-[#D4AF62] mt-0.5">
                    {selectedBranch.landmark}
                  </p>
                </div>
                <a
                  href={selectedBranch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/45 bg-[#141414] px-4 py-2 text-xs uppercase tracking-wider text-[#F1D99B] hover:border-[#D4AF62] self-start"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D4AF62]" />
                  <span>Open Google Maps</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#B8B2A8]">
                <div className="rounded-xl border border-[#D4AF62]/15 bg-[#141414] p-3.5 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#D4AF62]">
                    Street Address Status
                  </span>
                  <p className="text-[#F7F1E8]/90">
                    {selectedBranch.streetAddress}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D4AF62]/15 bg-[#141414] p-3.5 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#D4AF62]">
                    Operating Hours
                  </span>
                  <p className="text-[#F7F1E8]/90">
                    {selectedBranch.openingHours}
                  </p>
                </div>
              </div>

              {selectedBranch.secondaryPhone && (
                <p className="text-xs text-[#F1D99B] flex items-start gap-2 rounded-xl border border-[#D4AF62]/25 bg-[#781F32]/20 p-3">
                  <Info className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
                  <span>
                    Contact verification note: Supplied flyer shows{" "}
                    <strong>{selectedBranch.phone}</strong>; public listing also
                    references <strong>{selectedBranch.secondaryPhone}</strong>.
                  </span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={formatTelUrl(selectedBranch.phone)}
                  onClick={() =>
                    trackEvent(
                      "phone_click",
                      `Branches Finder Call - ${selectedBranch.name}`,
                      selectedBranch.id
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/45 bg-[#141414] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F7F1E8] hover:border-[#D4AF62]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF62]" />
                  <span>Call {selectedBranch.phone}</span>
                </a>

                <a
                  href={buildWhatsAppUrl({
                    phone: selectedBranch.whatsappNumber || selectedBranch.phone,
                    branchName: selectedBranch.name,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent(
                      "whatsapp_click",
                      `Branches Finder WhatsApp - ${selectedBranch.name}`,
                      selectedBranch.id
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#141414] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F7F1E8] hover:border-[#25D366]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>WhatsApp Branch</span>
                </a>

                <Link
                  href={`/contact?branch=${selectedBranch.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#090909]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Request Appointment</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Individual Operational Branch Directory Cards */}
      <section className="space-y-6">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#FFFFFF]">
          Confirmed Bengaluru Branch Directory
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {operational.map((branch, index) => (
            <article
              key={branch.id}
              id={branch.slug}
              className="luxury-surface rounded-2xl overflow-hidden flex flex-col scroll-mt-28"
            >
              <div className="relative h-52">
                <Image
                  src={branch.image}
                  alt={`Beauty Trendz ${branch.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#090909]/35 to-transparent" />
                <div className="absolute top-4 left-4 rounded-full border border-[#D4AF62]/40 bg-[#090909]/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F1D99B]">
                  Branch 0{index + 1}
                </div>
                {branch.googleRating && (
                  <div className="absolute top-4 right-4 rounded-full border border-[#D4AF62]/40 bg-[#090909]/85 px-3 py-1 text-xs text-[#F1D99B] inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-[#D4AF62] text-[#D4AF62]" />
                    <span>{branch.googleRating}</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-editorial text-2xl text-[#FFFFFF]">
                    {branch.name}
                  </h3>
                  <p className="text-sm text-[#D4AF62] flex items-start gap-2">
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>Landmark: {branch.landmark}</span>
                  </p>
                  <p className="text-xs text-[#B8B2A8] flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#D4AF62]" />
                    <span>{branch.openingHours}</span>
                  </p>
                  <p className="text-xs text-[#B8B2A8]">{branch.streetAddress}</p>
                  {branch.notes && (
                    <p className="text-[11px] text-[#B8B2A8]/85 pt-1">
                      {branch.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-3 border-t border-[#D4AF62]/15">
                  <a
                    href={formatTelUrl(branch.phone)}
                    onClick={() =>
                      trackEvent("phone_click", `Directory Call - ${branch.name}`, branch.id)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/35 bg-[#090909] px-4 py-2 text-xs text-[#F7F1E8] hover:border-[#D4AF62]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF62]" />
                    <span>{branch.phone}</span>
                  </a>
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/35 bg-[#090909] px-4 py-2 text-xs text-[#F7F1E8] hover:border-[#D4AF62]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#D4AF62]" />
                    <span>Directions</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl({
                      phone: branch.whatsappNumber || branch.phone,
                      branchName: branch.name,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent(
                        "whatsapp_click",
                        `Directory WhatsApp - ${branch.name}`,
                        branch.id
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/45 bg-[#090909] px-4 py-2 text-xs text-[#F7F1E8] hover:border-[#25D366]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                  {branch.instagramUrl && (
                    <a
                      href={branch.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/35 bg-[#090909] px-4 py-2 text-xs text-[#F7F1E8] hover:border-[#D4AF62]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-[#D4AF62]" />
                      <span>Instagram</span>
                    </a>
                  )}
                  <Link
                    href={`/contact?branch=${branch.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-5 py-2 text-xs font-semibold text-[#090909]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Book Here</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming Branch (Andrahalli) */}
      {showUpcoming && upcoming.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-editorial text-2xl text-[#FFFFFF]">
            Upcoming Expansion
          </h2>
          {upcoming.map((branch) => (
            <div
              key={branch.id}
              className="rounded-2xl border border-dashed border-[#D4AF62]/40 bg-[#141414]/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#781F32]/40 border border-[#D4AF62]/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F1D99B]">
                  Coming Soon · Subject to Management Confirmation
                </span>
                <h3 className="font-editorial text-2xl text-[#FFFFFF]">
                  {branch.name} Branch
                </h3>
                <p className="text-sm text-[#B8B2A8]">{branch.notes}</p>
                <p className="text-xs text-[#B8B2A8]/80">
                  Exact street address and opening date are intentionally omitted
                  until confirmed by management.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/45 px-5 py-2.5 text-xs uppercase tracking-wider text-[#F1D99B] hover:border-[#D4AF62] shrink-0 self-start md:self-auto"
              >
                <span>Register Launch Interest</span>
              </Link>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
