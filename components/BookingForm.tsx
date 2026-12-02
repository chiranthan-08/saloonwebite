"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Branch, OfferItem, ServiceItem } from "@/lib/types";
import { buildWhatsAppUrl, formatTelUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics-client";

const TIME_SLOTS = [
  "Morning (10:00 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:30 PM)",
  "Flexible — Call me to confirm",
];

export function BookingForm({
  branches,
  services,
  offers,
  initialBranchId = "",
  initialServiceName = "",
}: {
  branches: Branch[];
  services: ServiceItem[];
  offers: OfferItem[];
  initialBranchId?: string;
  initialServiceName?: string;
}) {
  const operationalBranches = branches.filter((b) => b.status === "operational");
  const validBranch = operationalBranches.some((b) => b.id === initialBranchId)
    ? initialBranchId
    : operationalBranches[0]?.id || "";

  const serviceOptions = Array.from(
    new Set([
      ...services.map((s) => s.name),
      ...offers.map((o) => `${o.title} (${o.priceLabel})`),
      "General Salon Consultation",
    ])
  );

  const matchedService =
    serviceOptions.find((opt) =>
      opt.toLowerCase().includes(initialServiceName.toLowerCase())
    ) ||
    initialServiceName ||
    serviceOptions[0] ||
    "General Salon Consultation";

  const todayIso = new Date().toISOString().split("T")[0];

  const [branchId, setBranchId] = useState(validBranch);
  const [serviceName, setServiceName] = useState(matchedService);
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    statusLabel: string;
    referenceNumber: string;
    branchName: string;
    branchPhone: string;
    branchWhatsapp: string;
    serviceName: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);

  const selectedBranch =
    operationalBranches.find((b) => b.id === branchId) || operationalBranches[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branchId,
          serviceName,
          customerName,
          mobile,
          preferredDate,
          preferredTime,
          notes,
          consentAccepted: consent,
          website: websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error || "Unable to submit appointment request. Please check your entries."
        );
      } else {
        trackEvent(
          "appointment_submit",
          `${data.submission.branchName} - ${data.submission.serviceName}`,
          data.submission.branchId
        );
        const branchObj = operationalBranches.find(
          (b) => b.id === data.submission.branchId
        );
        setConfirmation({
          statusLabel: data.statusLabel,
          referenceNumber: data.submission.referenceNumber,
          branchName: data.submission.branchName,
          branchPhone: branchObj?.phone || "",
          branchWhatsapp: branchObj?.whatsappNumber || branchObj?.phone || "",
          serviceName: data.submission.serviceName,
          preferredDate: data.submission.preferredDate,
          preferredTime: data.submission.preferredTime,
        });
      }
    } catch {
      setErrorMsg("Network error while sending request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left: Form */}
      <div className="lg:col-span-7 luxury-surface rounded-3xl p-6 sm:p-9">
        {confirmation ? (
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-8 w-8 text-[#D4AF62] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                  Reference No: {confirmation.referenceNumber}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#FFFFFF]">
                  {confirmation.statusLabel}
                </h2>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D4AF62]/25 bg-[#090909]/85 p-5 space-y-2.5 text-sm text-[#B8B2A8]">
              <p>
                <strong className="text-[#F7F1E8]">Branch:</strong>{" "}
                {confirmation.branchName}
              </p>
              <p>
                <strong className="text-[#F7F1E8]">Requested Service:</strong>{" "}
                {confirmation.serviceName}
              </p>
              <p>
                <strong className="text-[#F7F1E8]">Preferred Schedule:</strong>{" "}
                {confirmation.preferredDate} · {confirmation.preferredTime}
              </p>
            </div>

            <div className="rounded-xl border border-[#D4AF62]/20 bg-[#141414] p-4 flex items-start gap-3 text-xs text-[#B8B2A8]">
              <Info className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
              <p>
                This is an appointment request awaiting staff confirmation—not an
                automated live calendar lock. Our {confirmation.branchName} team
                will confirm slot availability shortly, or you can message them
                directly below.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl({
                  phone: confirmation.branchWhatsapp,
                  branchName: confirmation.branchName,
                  serviceName: `${confirmation.serviceName} on ${confirmation.preferredDate} (${confirmation.preferredTime}) [Ref: ${confirmation.referenceNumber}]`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent(
                    "whatsapp_click",
                    `Booking Followup - ${confirmation.branchName}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#090909] hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Details on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setCustomerName("");
                  setMobile("");
                  setNotes("");
                }}
                className="rounded-full border border-[#D4AF62]/40 px-5 py-3 text-xs uppercase tracking-wider text-[#F1D99B]"
              >
                New Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1 pb-2 border-b border-[#D4AF62]/15">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#FFFFFF]">
                Request an Appointment
              </h2>
              <p className="text-xs text-[#B8B2A8]">
                Select your branch, service, and preferred timing. Staff will
                confirm your slot directly.
              </p>
            </div>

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
                  htmlFor="booking-branch"
                  className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                >
                  Select Branch *
                </label>
                <select
                  id="booking-branch"
                  value={branchId}
                  onChange={(e) => {
                    setBranchId(e.target.value);
                    trackEvent("branch_select", `Booking Form - ${e.target.value}`, e.target.value);
                  }}
                  className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                >
                  {operationalBranches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} — {b.landmark}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                >
                  Select Service / Offer *
                </label>
                <select
                  id="booking-service"
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                >
                  {!serviceOptions.includes(serviceName) && (
                    <option value={serviceName}>{serviceName}</option>
                  )}
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-mobile"
                  className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                >
                  Mobile Number *
                </label>
                <input
                  id="booking-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                >
                  Preferred Date *
                </label>
                <input
                  id="booking-date"
                  type="date"
                  required
                  min={todayIso}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                >
                  Preferred Time Window *
                </label>
                <select
                  id="booking-time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
              >
                Optional Notes / Stylist Request
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any styling preferences, multiple guests, or questions..."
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
                I understand this submits an appointment request awaiting salon
                confirmation, and I consent to Beauty Trendz contacting me by
                phone or WhatsApp regarding my enquiry.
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] disabled:opacity-60 hover:brightness-105 transition-all"
            >
              <Send className="h-3.5 w-3.5" />
              <span>
                {submitting
                  ? "Submitting Request..."
                  : "Submit Appointment Request"}
              </span>
            </button>
          </form>
        )}
      </div>

      {/* Right: Selected Branch Quick Info + All Branches */}
      <aside className="lg:col-span-5 space-y-6">
        {selectedBranch && (
          <div className="burgundy-glow-surface rounded-3xl p-6 sm:p-7 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F1D99B]">
              Selected Branch Desk
            </span>
            <h3 className="font-editorial text-2xl text-[#FFFFFF]">
              {selectedBranch.name}
            </h3>
            <div className="space-y-2 text-xs text-[#B8B2A8]">
              <p className="flex items-start gap-2 text-[#F1D99B]">
                <MapPin className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
                <span>{selectedBranch.landmark}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D4AF62]" />
                <span>{selectedBranch.openingHours}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#D4AF62]" />
                <span>{selectedBranch.phone}</span>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={formatTelUrl(selectedBranch.phone)}
                onClick={() =>
                  trackEvent("phone_click", `Contact Desk - ${selectedBranch.name}`, selectedBranch.id)
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/45 bg-[#090909]/85 px-4 py-2 text-xs text-[#F7F1E8]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4AF62]" />
                <span>Call Desk</span>
              </a>
              <a
                href={buildWhatsAppUrl({
                  phone: selectedBranch.whatsappNumber || selectedBranch.phone,
                  branchName: selectedBranch.name,
                  serviceName,
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", `Contact Desk - ${selectedBranch.name}`, selectedBranch.id)
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#090909]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Branch</span>
              </a>
            </div>
          </div>
        )}

        <div className="luxury-surface rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#F1D99B]">
            <ShieldCheck className="h-4 w-4 text-[#D4AF62]" />
            <h3 className="font-editorial text-lg">
              Direct Branch Phone Lines
            </h3>
          </div>
          <div className="space-y-3">
            {operationalBranches.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#D4AF62]/15 bg-[#090909]/70 px-4 py-3 text-xs"
              >
                <div>
                  <p className="font-medium text-[#F7F1E8]">{b.name}</p>
                  <p className="text-[11px] text-[#B8B2A8]">{b.landmark}</p>
                </div>
                <a
                  href={formatTelUrl(b.phone)}
                  onClick={() =>
                    trackEvent("phone_click", `Sidebar - ${b.name}`, b.id)
                  }
                  className="text-[#F1D99B] font-medium hover:underline shrink-0"
                >
                  {b.phone}
                </a>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#B8B2A8]/80 flex items-start gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
            <span>
              Live slot availability can be connected once salon scheduling
              software (e.g., MioSalon) is integrated.
            </span>
          </p>
        </div>
      </aside>
    </div>
  );
}
