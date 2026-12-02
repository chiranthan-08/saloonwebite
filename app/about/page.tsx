import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import { getCmsData } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Beauty Trendz Unisex Salon — our philosophy, multi-branch presence across Bengaluru, and dedication to consistent hair and beauty care.",
};

export default async function AboutPage() {
  const cms = await getCmsData();
  const operationalBranches = cms.branches.filter(
    (b) => b.status === "operational"
  );

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-[#F7F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
              About Beauty Trendz
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFFFFF] leading-tight">
              Beauty That Reflects You.
            </h1>
            <p className="text-base sm:text-lg text-[#B8B2A8] leading-relaxed">
              {cms.brand.aboutIntro}
            </p>
            <p className="text-base text-[#B8B2A8] leading-relaxed">
              {cms.brand.aboutPhilosophy}
            </p>

            <div className="rounded-xl border border-[#D4AF62]/25 bg-[#141414] p-4 flex items-start gap-3">
              <Info className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
              <p className="text-xs text-[#B8B2A8]">
                {cms.brand.aboutConfirmationNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF62]/30 shadow-2xl">
            <Image
              src="/images/hero-salon.jpg"
              alt="Beauty Trendz Bengaluru salon concept interior"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-promotional-script text-2xl text-[#F1D99B]">
                Beauty Trendz Bengaluru
              </p>
              <p className="text-xs text-[#B8B2A8]">
                Unisex Salon &amp; Grooming Destination
              </p>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Brand Philosophy",
              body: "Every appointment begins with attentive consultation—pairing contemporary hair and skin care techniques with a welcoming unisex environment.",
            },
            {
              title: "Professional Team & Environment",
              body: "Clean stations, focused service standards, and structured branch-level care. Stylist credentials, leadership bios, and team portraits can be added via the Management CMS.",
            },
            {
              title: "Multi-Branch Bengaluru Presence",
              body: `Serving guests across ${operationalBranches
                .map((b) => b.name)
                .join(", ")}—designed for consistent brand identity and convenient neighbourhood access.`,
            },
          ].map((item) => (
            <div key={item.title} className="luxury-surface rounded-2xl p-7 space-y-3">
              <Sparkles className="h-5 w-5 text-[#D4AF62]" />
              <h2 className="font-editorial text-2xl text-[#FFFFFF]">
                {item.title}
              </h2>
              <p className="text-sm text-[#B8B2A8] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </section>

        {/* Editable Management Profile Checklist */}
        <section className="luxury-surface rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF62]">
                Verified Brand Facts &amp; Editable Story Slots
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#FFFFFF] mt-1">
                Consistent Identity Across Every Touchpoint
              </h2>
            </div>
            <Link
              href="/branches"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909]"
            >
              <MapPin className="h-4 w-4" />
              <span>Explore Our Branches</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#B8B2A8]">
            {[
              "Official spelling standardised as BEAUTY TRENDZ across web, Google listings, and promotional material.",
              "Four confirmed Bengaluru locations with verified landmark cues and branch phone lines.",
              "Unisex service menu spanning Women's Hair Styling, Men's Grooming, Skin Care, and Hair Treatments.",
              "Privilege Club loyalty tiers (Silver ₹99, Gold ₹499, Diamond ₹999) prepared for owner-approved terms.",
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-2.5 rounded-xl border border-[#D4AF62]/15 bg-[#090909]/70 p-4"
              >
                <CheckCircle2 className="h-4 w-4 text-[#D4AF62] shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F1D99B] hover:text-[#D4AF62]"
            >
              <span>Request an Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
