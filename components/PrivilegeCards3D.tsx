"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Crown, Sparkles, CheckCircle2, Info, ArrowRight } from "lucide-react";
import { PrivilegeTier } from "@/lib/types";

interface PrivilegeCards3DProps {
  tiers: PrivilegeTier[];
  onSelectTier?: (tierId: PrivilegeTier["id"]) => void;
  selectedTierId?: PrivilegeTier["id"];
  mode?: "preview" | "full";
}

function InteractiveTierCard({
  tier,
  onSelectTier,
  isSelected,
  mode,
}: {
  tier: PrivilegeTier;
  onSelectTier?: (tierId: PrivilegeTier["id"]) => void;
  isSelected?: boolean;
  mode: "preview" | "full";
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 10,
      ry: (x - 0.5) * 12,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const palette =
    tier.id === "silver"
      ? {
          ring: "border-[#D6D6D6]/35 hover:border-[#EAEAEA]/65",
          badge: "bg-[#D6D6D6]/15 text-[#EAEAEA] border-[#D6D6D6]/35",
          foil: "from-[#F2F2F2] via-[#BDBDBD] to-[#8E8E8E]",
          glow: "rgba(230,230,230,0.16)",
        }
      : tier.id === "gold"
      ? {
          ring: "border-[#D4AF62]/50 hover:border-[#F1D99B]",
          badge: "bg-[#D4AF62]/15 text-[#F1D99B] border-[#D4AF62]/45",
          foil: "from-[#F1D99B] via-[#D4AF62] to-[#9E772E]",
          glow: "rgba(212,175,98,0.22)",
        }
      : {
          ring: "border-[#F1D99B]/55 hover:border-[#FFFFFF]",
          badge: "bg-[#781F32]/40 text-[#F1D99B] border-[#F1D99B]/45",
          foil: "from-[#FFFFFF] via-[#F1D99B] to-[#D4AF62]",
          glow: "rgba(241,217,155,0.24)",
        };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className={`relative rounded-2xl border bg-[#141414]/95 p-7 flex flex-col justify-between transition-colors shadow-2xl ${
        palette.ring
      } ${isSelected ? "ring-2 ring-[#F1D99B]" : ""}`}
    >
      {/* Dynamic specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-75 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${palette.glow}, transparent 60%)`,
        }}
      />

      <div className="relative z-10 space-y-6">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.2em] ${palette.badge}`}
            >
              {tier.id === "diamond" ? (
                <Sparkles className="h-3 w-3" />
              ) : (
                <Crown className="h-3 w-3" />
              )}
              <span>Privilege Club</span>
            </span>
            <h3
              className={`mt-4 font-editorial text-2xl font-semibold tracking-wide bg-gradient-to-r ${palette.foil} bg-clip-text text-transparent`}
            >
              {tier.name}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-3xl font-editorial font-semibold text-[#F7F1E8]">
              ₹{tier.priceInr}
            </p>
            <p className="text-[11px] text-[#B8B2A8]">Membership Fee</p>
          </div>
        </div>

        <p className="text-sm text-[#B8B2A8] leading-relaxed">{tier.tagline}</p>

        {/* Editable Benefits Block */}
        <div className="rounded-xl border border-[#D4AF62]/20 bg-[#090909]/70 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#F1D99B]">
              Tier Benefits &amp; Terms
            </span>
            {!tier.benefitsConfirmed && (
              <span className="inline-flex items-center gap-1 text-[10px] text-[#D4AF62]">
                <Info className="h-3 w-3" />
                Editable in CMS
              </span>
            )}
          </div>
          <ul className="space-y-2 text-xs text-[#F7F1E8]/85">
            {tier.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          {mode === "full" && (
            <div className="pt-3 mt-3 border-t border-[#D4AF62]/15 space-y-1.5 text-[11px] text-[#B8B2A8]">
              <p>
                <strong className="text-[#F7F1E8]">Validity:</strong>{" "}
                {tier.validityPeriod}
              </p>
              <p>
                <strong className="text-[#F7F1E8]">Branch Eligibility:</strong>{" "}
                {tier.branchAvailability}
              </p>
              <p>
                <strong className="text-[#F7F1E8]">Renewal:</strong>{" "}
                {tier.renewalConditions}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="relative z-10 mt-7">
        {onSelectTier ? (
          <button
            type="button"
            onClick={() => onSelectTier(tier.id)}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
              isSelected
                ? "bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] text-[#090909]"
                : "border border-[#D4AF62]/45 bg-[#090909] text-[#F1D99B] hover:bg-[#D4AF62] hover:text-[#090909]"
            }`}
          >
            <span>
              {isSelected ? "Selected for Enquiry" : `Enquire ${tier.name}`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <Link
            href={`/privilege-club?tier=${tier.id}#register`}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF62]/45 bg-[#090909] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F1D99B] hover:bg-[#D4AF62] hover:text-[#090909] transition-all"
          >
            <span>Explore {tier.name.split(" ")[0]}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </motion.div>
  );
}

export function PrivilegeCards3D({
  tiers,
  onSelectTier,
  selectedTierId,
  mode = "preview",
}: PrivilegeCards3DProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      {tiers.map((tier) => (
        <InteractiveTierCard
          key={tier.id}
          tier={tier}
          onSelectTier={onSelectTier}
          isSelected={selectedTierId === tier.id}
          mode={mode}
        />
      ))}
    </div>
  );
}
