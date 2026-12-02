"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, MapPin, ArrowUpRight, Phone } from "lucide-react";
import { Branch } from "@/lib/types";
import { buildWhatsAppUrl, formatTelUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics-client";

export function WhatsAppWidget({ branches }: { branches: Branch[] }) {
  const operational = branches.filter((b) => b.status === "operational");
  const [open, setOpen] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState(
    operational[0]?.id || ""
  );
  const [selectedService, setSelectedService] = useState(
    "Appointment & Service Enquiry"
  );

  const selectedBranch =
    operational.find((b) => b.id === selectedBranchId) || operational[0];

  const handleOpenWhatsApp = () => {
    if (!selectedBranch) return;
    trackEvent(
      "whatsapp_click",
      `Floating Widget - ${selectedBranch.name}`,
      selectedBranch.id
    );
    const url = buildWhatsAppUrl({
      phone: selectedBranch.whatsappNumber || selectedBranch.phone,
      branchName: selectedBranch.name,
      serviceName: selectedService,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && selectedBranch && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[320px] sm:w-[350px] rounded-2xl border border-[#D4AF62]/35 bg-[#141414]/95 backdrop-blur-xl p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#D4AF62]/20">
              <div>
                <p className="font-editorial text-base text-[#F1D99B]">
                  WhatsApp Concierge
                </p>
                <p className="text-xs text-[#B8B2A8]">
                  Select a Bengaluru branch to start a direct chat
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 text-[#B8B2A8] hover:text-[#F7F1E8]"
                aria-label="Close WhatsApp concierge"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#B8B2A8] mb-1.5">
                  Choose Branch
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {operational.map((branch) => {
                    const active = branch.id === selectedBranch.id;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => {
                          setSelectedBranchId(branch.id);
                          trackEvent("branch_select", `WhatsApp Widget - ${branch.name}`, branch.id);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors border ${
                          active
                            ? "border-[#D4AF62] bg-[#D4AF62]/15 text-[#F1D99B]"
                            : "border-[#D4AF62]/15 bg-[#090909]/70 text-[#F7F1E8]/85 hover:border-[#D4AF62]/40"
                        }`}
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <MapPin className="h-3.5 w-3.5 text-[#D4AF62]" />
                          {branch.name}
                        </span>
                        <span className="text-[11px] text-[#B8B2A8]">
                          {branch.phone}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="wa-widget-topic"
                  className="block text-[11px] uppercase tracking-wider text-[#B8B2A8] mb-1.5"
                >
                  Enquiry Topic
                </label>
                <select
                  id="wa-widget-topic"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-xs text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
                >
                  <option value="Appointment & Service Enquiry">
                    Appointment &amp; Service Enquiry
                  </option>
                  <option value="Women's Haircut + Wash + Setting (₹299 Offer)">
                    Women&apos;s Haircut + Wash + Setting (₹299)
                  </option>
                  <option value="Men's Haircut + Beard Trim + Wash (₹149 Offer)">
                    Men&apos;s Haircut + Beard Trim + Wash (₹149)
                  </option>
                  <option value="Silver Hydra Facial (₹999 Offer)">
                    Silver Hydra Facial (₹999)
                  </option>
                  <option value="Keratin & Botex Hair Treatment (₹3,999 Offer)">
                    Keratin Hair Treatment (₹3,999)
                  </option>
                  <option value="Privilege Club Membership">
                    Privilege Club Membership
                  </option>
                </select>
              </div>

              <div className="pt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-[#090909] hover:brightness-105 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={formatTelUrl(selectedBranch.phone)}
                  onClick={() =>
                    trackEvent("phone_click", `Widget Call - ${selectedBranch.name}`, selectedBranch.id)
                  }
                  className="inline-flex items-center justify-center rounded-full border border-[#D4AF62]/35 bg-[#090909] p-2.5 text-[#F1D99B] hover:border-[#D4AF62]"
                  aria-label={`Call ${selectedBranch.name} branch`}
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center gap-2.5 rounded-full border border-[#D4AF62]/50 bg-[#141414]/95 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F1D99B] shadow-[0_12px_32px_rgba(0,0,0,0.65)] hover:border-[#D4AF62] hover:bg-[#1c1a18] transition-all"
        aria-label="Open WhatsApp branch enquiry"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-[#090909]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </button>
    </div>
  );
}
