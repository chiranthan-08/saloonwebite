"use client";

import { useState } from "react";
import { CheckCircle2, Info, QrCode, Shield, Sparkles, Send } from "lucide-react";
import { Branch, PrivilegeTier } from "@/lib/types";
import { PrivilegeCards3D } from "./PrivilegeCards3D";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics-client";

export function PrivilegeClubClient({
  tiers,
  branches,
  initialTierId = "gold",
}: {
  tiers: PrivilegeTier[];
  branches: Branch[];
  initialTierId?: string;
}) {
  const operationalBranches = branches.filter((b) => b.status === "operational");
  const validTier = tiers.some((t) => t.id === initialTierId)
    ? (initialTierId as PrivilegeTier["id"])
    : "gold";

  const [selectedTierId, setSelectedTierId] =
    useState<PrivilegeTier["id"]>(validTier);
  const [branchId, setBranchId] = useState(operationalBranches[0]?.id || "");
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    statusLabel: string;
    referenceNumber: string;
    tierName: string;
    preferredBranchName: string;
  } | null>(null);

  const selectedTier =
    tiers.find((t) => t.id === selectedTierId) || tiers[0];
  const selectedBranch =
    operationalBranches.find((b) => b.id === branchId) || operationalBranches[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/memberships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tierId: selectedTierId,
          preferredBranchId: branchId,
          customerName,
          mobile,
          email,
          notes,
          consentAccepted: consent,
          website: websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit enquiry.");
      } else {
        trackEvent(
          "membership_enquiry",
          data.submission.tierName,
          data.submission.preferredBranchId
        );
        setSuccessData({
          statusLabel: data.statusLabel,
          referenceNumber: data.submission.referenceNumber,
          tierName: data.submission.tierName,
          preferredBranchName: data.submission.preferredBranchName,
        });
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-16">
      <PrivilegeCards3D
        tiers={tiers}
        selectedTierId={selectedTierId}
        onSelectTier={(id) => {
          setSelectedTierId(id);
          const el = document.getElementById("register");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        mode="full"
      />

      {/* Editable Tier Governance Matrix */}
      <section className="luxury-surface rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF62]">
              Membership Terms &amp; Future CRM Architecture
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#FFFFFF] mt-1">
              Transparent Privilege Club Framework
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/30 bg-[#090909] px-4 py-2 text-xs text-[#F1D99B]">
            <QrCode className="h-4 w-4 text-[#D4AF62]" />
            <span>QR &amp; CRM Integration Ready</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#D4AF62]/25 text-[#F1D99B]">
                <th className="py-3 pr-4 font-medium">Club Parameter</th>
                {tiers.map((tier) => (
                  <th key={tier.id} className="py-3 px-4 font-medium">
                    {tier.name} (₹{tier.priceInr})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF62]/15 text-[#B8B2A8]">
              <tr>
                <td className="py-3.5 pr-4 text-[#F7F1E8]">Validity Period</td>
                {tiers.map((t) => (
                  <td key={t.id} className="py-3.5 px-4">
                    {t.validityPeriod}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-[#F7F1E8]">
                  Discount Eligibility
                </td>
                {tiers.map((t) => (
                  <td key={t.id} className="py-3.5 px-4">
                    {t.discountEligibility}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-[#F7F1E8]">
                  Branch Availability
                </td>
                {tiers.map((t) => (
                  <td key={t.id} className="py-3.5 px-4">
                    {t.branchAvailability}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-[#F7F1E8]">
                  Renewal Conditions
                </td>
                {tiers.map((t) => (
                  <td key={t.id} className="py-3.5 px-4">
                    {t.renewalConditions}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-[#D4AF62]/20 bg-[#090909]/80 p-4 flex items-start gap-3 text-xs text-[#B8B2A8]">
          <Info className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
          <p>
            Exact tier benefits, exclusions, and cross-branch redemption rules
            are editable in the Management CMS. Planned integration support for
            QR digital membership cards, loyalty points, expiry reminders, and
            CRM tracking is architected into our submission schema—without
            claiming these automated systems are already live before activation.
          </p>
        </div>
      </section>

      {/* Registration / Enquiry Form */}
      <section
        id="register"
        className="luxury-surface rounded-3xl p-6 sm:p-10 scroll-mt-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#D4AF62]">
              Membership Enquiry
            </p>
            <h2 className="font-editorial text-3xl text-[#FFFFFF]">
              Join or Enquire About the Privilege Club
            </h2>
            <p className="text-sm text-[#B8B2A8] leading-relaxed">
              Submit your preferred membership tier and Bengaluru branch. Our
              branch desk will confirm exact tier benefits, validity, and
              in-salon or digital activation details.
            </p>

            {selectedTier && (
              <div className="rounded-2xl border border-[#D4AF62]/30 bg-[#090909]/80 p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-[#D4AF62]">
                    Selected Tier
                  </span>
                  <Sparkles className="h-4 w-4 text-[#D4AF62]" />
                </div>
                <p className="font-editorial text-xl text-[#F1D99B]">
                  {selectedTier.name} — ₹{selectedTier.priceInr}
                </p>
                <p className="text-xs text-[#B8B2A8]">{selectedTier.terms[0]}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {successData ? (
              <div className="rounded-2xl border border-[#D4AF62]/45 bg-[#090909] p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-3 text-[#F1D99B]">
                  <CheckCircle2 className="h-7 w-7 text-[#D4AF62]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D4AF62]">
                      Reference: {successData.referenceNumber}
                    </p>
                    <h3 className="font-editorial text-xl text-[#FFFFFF]">
                      {successData.statusLabel}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#B8B2A8]">
                  We have recorded your enquiry for{" "}
                  <strong className="text-[#F7F1E8]">
                    {successData.tierName}
                  </strong>{" "}
                  at{" "}
                  <strong className="text-[#F7F1E8]">
                    {successData.preferredBranchName}
                  </strong>
                  .
                </p>
                <div className="flex flex-wrap gap-3">
                  {selectedBranch && (
                    <a
                      href={buildWhatsAppUrl({
                        phone:
                          selectedBranch.whatsappNumber || selectedBranch.phone,
                        branchName: selectedBranch.name,
                        serviceName: `${successData.tierName} (Ref: ${successData.referenceNumber})`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold text-[#090909]"
                    >
                      <span>Follow Up on WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSuccessData(null);
                      setCustomerName("");
                      setMobile("");
                      setEmail("");
                      setNotes("");
                    }}
                    className="rounded-full border border-[#D4AF62]/40 px-5 py-3 text-xs text-[#F1D99B]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={websiteHoneypot}
                  onChange={(e) => setWebsiteHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pc-tier"
                      className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                    >
                      Membership Tier *
                    </label>
                    <select
                      id="pc-tier"
                      value={selectedTierId}
                      onChange={(e) =>
                        setSelectedTierId(e.target.value as PrivilegeTier["id"])
                      }
                      className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                    >
                      {tiers.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} — ₹{tier.priceInr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pc-branch"
                      className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                    >
                      Preferred Branch *
                    </label>
                    <select
                      id="pc-branch"
                      value={branchId}
                      onChange={(e) => setBranchId(e.target.value)}
                      className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                    >
                      {operationalBranches.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} ({b.landmark})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pc-name"
                      className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="pc-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pc-mobile"
                      className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                    >
                      Mobile Number (10-digit India) *
                    </label>
                    <input
                      id="pc-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. 98XXXXXXXX"
                      className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pc-email"
                    className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="pc-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pc-notes"
                    className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                  >
                    Questions or Notes (Optional)
                  </label>
                  <textarea
                    id="pc-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ask about cross-branch validity, family usage, or renewal terms..."
                    className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 text-xs text-[#B8B2A8] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#D4AF62]"
                  />
                  <span>
                    I consent to Beauty Trendz contacting me by phone or
                    WhatsApp regarding this Privilege Club membership enquiry.
                  </span>
                </label>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#A82337] bg-[#781F32]/30 px-4 py-3 text-xs text-[#F7F1E8]"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] disabled:opacity-60 hover:brightness-105 transition-all"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {submitting
                      ? "Submitting..."
                      : "Submit Membership Enquiry"}
                  </span>
                </button>

                <p className="text-[11px] text-[#B8B2A8]/80 flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-[#D4AF62]" />
                  <span>
                    No online payment is collected on this form; activation is
                    confirmed with the branch desk.
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
