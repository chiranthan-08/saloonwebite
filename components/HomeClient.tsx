"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Phone,
  Navigation,
  Sparkles,
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Star,
  Info,
  Camera,
} from "lucide-react";
import { CmsData, OfferItem } from "@/lib/types";
import { Hero3DCanvas } from "./Hero3DCanvas";
import { PrivilegeCards3D } from "./PrivilegeCards3D";
import { buildWhatsAppUrl, formatTelUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics-client";

const SERVICE_CATEGORIES_PREVIEW = [
  {
    title: "Hair Styling & Haircuts",
    audience: "Women & Unisex",
    image: "/images/hair-styling-1.jpg",
    href: "/services?category=women",
  },
  {
    title: "Hair Wash & Hair Setting",
    audience: "Signature Finish",
    image: "/images/hair-styling-2.jpg",
    href: "/services?category=women",
  },
  {
    title: "Men's Grooming",
    audience: "Modern Cuts",
    image: "/images/mens-grooming.jpg",
    href: "/services?category=men",
  },
  {
    title: "Beard Styling & Trimming",
    audience: "Precision Detail",
    image: "/images/mens-grooming.jpg",
    href: "/services?category=men",
  },
  {
    title: "Skin Care & Facials",
    audience: "Hydra & Glow",
    image: "/images/skincare-facial.jpg",
    href: "/services?category=skincare",
  },
  {
    title: "Hair Treatments",
    audience: "Repair & Shine",
    image: "/images/keratin-treatment.jpg",
    href: "/services?category=haircare",
  },
  {
    title: "Keratin Treatments",
    audience: "Smooth Rituals",
    image: "/images/keratin-treatment.jpg",
    href: "/services?category=haircare",
  },
];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function HomeClient({
  cms,
  activeOffers,
}: {
  cms: CmsData;
  activeOffers: OfferItem[];
}) {
  const operationalBranches = cms.branches.filter(
    (b) => b.status === "operational"
  );
  const upcomingBranch = cms.branches.find((b) => b.status === "upcoming");
  const publishedTestimonials = cms.testimonials.filter(
    (t) => t.published && t.verifiedByManagement
  );

  return (
    <div className="bg-[#090909] text-[#F7F1E8]">
      {/* B. CINEMATIC HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        {/* Background photography + dark luxury gradient */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-salon.jpg"
            alt="Beauty Trendz luxury obsidian and champagne gold salon interior"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/82 to-[#090909]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(120,31,50,0.28),transparent_48%)]" />
        </div>

        {/* Subtle 3D gold sculptural strand layer */}
        <Hero3DCanvas />

        <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          {/* Promotional Announcement Strip */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF62]/35 bg-[#141414]/85 backdrop-blur-md px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F1D99B] mb-8"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF62]" />
            <span>{cms.brand.heroAnnouncement}</span>
          </motion.div>

          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-promotional-script text-2xl sm:text-3xl text-[#D4AF62]"
            >
              A Little Luxury. A Lot of Confidence.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.06] text-[#FFFFFF]"
            >
              LOOK GOOD.{" "}
              <span className="gold-gradient-text block sm:inline">
                FEEL BEAUTIFUL.
              </span>{" "}
              <span className="block mt-1">BE TRENDZ.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="text-base sm:text-lg text-[#B8B2A8] max-w-xl leading-relaxed"
            >
              Discover your style. Experience professional beauty and grooming
              services designed around you—across four neighbourhood branches in
              Bengaluru.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#090909] shadow-[0_12px_36px_rgba(212,175,98,0.3)] hover:brightness-105 transition-all"
              >
                <Calendar className="h-4 w-4" />
                <span>BOOK AN APPOINTMENT</span>
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D4AF62]/50 bg-[#141414]/75 backdrop-blur-md px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F1D99B] hover:border-[#F1D99B] hover:bg-[#1c1a18] transition-all"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Quick Branch Pill Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="pt-6 flex flex-wrap items-center gap-2.5 text-xs text-[#B8B2A8]"
            >
              <span className="uppercase tracking-[0.16em] text-[10px] text-[#D4AF62]">
                Bengaluru Locations:
              </span>
              {operationalBranches.map((b) => (
                <Link
                  key={b.id}
                  href={`/branches#${b.slug}`}
                  onClick={() => trackEvent("branch_select", `Hero Pill - ${b.name}`, b.id)}
                  className="rounded-full border border-[#D4AF62]/20 bg-[#141414]/80 px-3 py-1 hover:border-[#D4AF62] hover:text-[#F1D99B] transition-colors"
                >
                  {b.name}
                </Link>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#brand-intro"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#B8B2A8] hover:text-[#F1D99B] transition-colors"
          aria-label="Scroll to brand introduction"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 text-[#D4AF62] animate-bounce" />
        </a>
      </section>

      {/* C. BRAND INTRODUCTION */}
      <section
        id="brand-intro"
        className="py-24 sm:py-32 border-t border-[#D4AF62]/15 editorial-grain"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
                The Beauty Trendz Signature
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-tight text-[#FFFFFF]">
                BEAUTY IS AN EXPERIENCE.{" "}
                <span className="text-[#F1D99B]">MAKE IT YOURS.</span>
              </h2>
              <div className="h-[1px] w-24 bg-gradient-to-r from-[#D4AF62] to-transparent" />
              <p className="text-base text-[#B8B2A8] leading-relaxed">
                {cms.brand.aboutIntro}
              </p>
              <p className="text-base text-[#B8B2A8] leading-relaxed">
                {cms.brand.aboutPhilosophy}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                <div className="rounded-xl border border-[#D4AF62]/20 bg-[#141414] p-4">
                  <p className="font-editorial text-2xl text-[#F1D99B]">4</p>
                  <p className="text-xs text-[#B8B2A8] mt-1">
                    Operational Bengaluru Branches
                  </p>
                </div>
                <div className="rounded-xl border border-[#D4AF62]/20 bg-[#141414] p-4">
                  <p className="font-editorial text-2xl text-[#F1D99B]">4.8–4.9★</p>
                  <p className="text-xs text-[#B8B2A8] mt-1">
                    Public Google Branch Ratings
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-xl border border-[#D4AF62]/20 bg-[#141414] p-4">
                  <p className="font-editorial text-2xl text-[#F1D99B]">Unisex</p>
                  <p className="text-xs text-[#B8B2A8] mt-1">
                    Women&apos;s &amp; Men&apos;s Styling
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F1D99B] hover:text-[#D4AF62] transition-colors"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Asymmetric Editorial Imagery */}
            <motion.div
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-6 grid grid-cols-12 gap-4 items-end"
            >
              <div className="col-span-7 relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF62]/30 shadow-2xl">
                <Image
                  src="/images/hair-styling-1.jpg"
                  alt="Editorial women's hair styling"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-[11px] uppercase tracking-[0.16em] text-[#F1D99B]">
                  Precision Styling &amp; Care
                </p>
              </div>

              <div className="col-span-5 space-y-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF62]/25 shadow-xl">
                  <Image
                    src="/images/mens-grooming.jpg"
                    alt="Editorial men's grooming"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="rounded-xl border border-[#D4AF62]/25 bg-[#141414] p-4">
                  <p className="font-promotional-script text-xl text-[#D4AF62]">
                    Your Style. Your Statement.
                  </p>
                  <p className="text-[11px] text-[#B8B2A8] mt-1">
                    Thoughtful unisex grooming across West &amp; North-West Bengaluru.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. SERVICES PREVIEW */}
      <section className="py-24 bg-[#141414]/65 border-t border-[#D4AF62]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
                Curated Service Pillars
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
                Experience the Art of Grooming
              </h2>
              <p className="text-sm sm:text-base text-[#B8B2A8]">
                Explore our seven core service pillars across hair styling,
                men&apos;s grooming, skin care, and restorative treatments.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/50 bg-[#090909] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F1D99B] hover:bg-[#D4AF62] hover:text-[#090909] transition-all self-start md:self-auto"
            >
              <span>EXPLORE ALL SERVICES</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 7 Category Showcase Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {SERVICE_CATEGORIES_PREVIEW.map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <Link
                  href={cat.href}
                  className="group relative block h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#D4AF62]/20 hover:border-[#D4AF62]/70 transition-all"
                >
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/45 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF62]">
                        {cat.audience}
                      </span>
                      <h3 className="font-editorial text-xl text-[#FFFFFF] mt-1 group-hover:text-[#F1D99B] transition-colors">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/40 bg-[#090909]/80 text-[#F1D99B] group-hover:bg-[#D4AF62] group-hover:text-[#090909] transition-colors">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Highlighted Editable Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {cms.services.slice(0, 4).map((service) => (
              <div
                key={service.id}
                className="luxury-surface rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#D4AF62]">
                    {service.categoryLabel}
                  </span>
                  <h3 className="font-editorial text-lg text-[#FFFFFF]">
                    {service.name}
                  </h3>
                  <p className="text-xs text-[#B8B2A8] leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#D4AF62]/15 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F1D99B]">
                    {service.priceLabel}
                  </span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.name)}`}
                    className="text-[11px] uppercase tracking-wider text-[#D4AF62] hover:text-[#F1D99B]"
                  >
                    Book →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. SPECIAL OFFERS SECTION (Burgundy + Gold) */}
      <section className="py-24 border-t border-[#D4AF62]/20 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(120,31,50,0.35),transparent_55%)] pointer-events-none"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.26em] text-[#F1D99B]">
                Verified Promotional Campaigns
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
                Exclusive Salon Offers
              </h2>
              <p className="text-sm sm:text-base text-[#B8B2A8]">
                Featured flyer offers with transparent branch eligibility. Offer
                periods and final terms are configurable by salon management.
              </p>
            </div>
            <Link
              href="/offers"
              className="inline-flex items-center gap-2 rounded-full bg-[#781F32] border border-[#D4AF62]/45 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F1E8] hover:bg-[#A82337] transition-colors self-start md:self-auto"
            >
              <span>View All Offers &amp; Terms</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeOffers.map((offer) => (
              <div
                key={offer.id}
                onMouseEnter={() =>
                  trackEvent("offer_view", offer.title, offer.eligibleBranchIds[0])
                }
                className="burgundy-glow-surface rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#A82337]/40 border border-[#D4AF62]/40 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F1D99B]">
                      {offer.badge}
                    </span>
                    <span className="font-editorial text-2xl font-bold text-[#F1D99B]">
                      {offer.priceLabel}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl text-[#FFFFFF]">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-[#D4AF62]">{offer.subtitle}</p>
                  <p className="text-xs text-[#B8B2A8] flex items-start gap-1.5 pt-1">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                    <span>{offer.eligibilityLabel}</span>
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#D4AF62]/20">
                  {offer.requiresManagementApproval && (
                    <p className="text-[11px] text-[#B8B2A8]/90 flex items-start gap-1.5">
                      <Info className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                      <span>{offer.terms[0]}</span>
                    </p>
                  )}
                  <Link
                    href={`/contact?branch=${
                      offer.eligibleBranchIds.length === 1
                        ? offer.eligibleBranchIds[0]
                        : ""
                    }&service=${encodeURIComponent(offer.title)}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] hover:brightness-105 transition-all"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. BRANCH SHOWCASE */}
      <section className="py-24 bg-[#141414]/60 border-t border-[#D4AF62]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
              Across Bengaluru
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
              Your Favourite Beauty Destination
            </h2>
            <p className="text-sm sm:text-base text-[#B8B2A8]">
              Visit your nearest Beauty Trendz salon in Bengaluru—or reach out
              directly by phone or WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {operationalBranches.map((branch) => (
              <div
                key={branch.id}
                className="luxury-surface rounded-2xl overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="relative sm:w-44 h-48 sm:h-auto shrink-0">
                  <Image
                    src={branch.image}
                    alt={`Beauty Trendz ${branch.name} branch`}
                    fill
                    sizes="(max-width: 640px) 100vw, 180px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-editorial text-xl text-[#FFFFFF]">
                        {branch.name}
                      </h3>
                      {branch.googleRating && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF62]/35 px-2.5 py-0.5 text-xs text-[#F1D99B]">
                          <Star className="h-3 w-3 fill-[#D4AF62] text-[#D4AF62]" />
                          {branch.googleRating}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#D4AF62] flex items-start gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{branch.landmark}</span>
                    </p>
                    <p className="text-xs text-[#B8B2A8] flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[#D4AF62]" />
                      <a
                        href={formatTelUrl(branch.phone)}
                        onClick={() =>
                          trackEvent("phone_click", branch.name, branch.id)
                        }
                        className="hover:text-[#F1D99B] transition-colors"
                      >
                        {branch.phone}
                      </a>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <a
                      href={branch.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/35 bg-[#090909] px-3.5 py-2 text-[11px] uppercase tracking-wider text-[#F7F1E8] hover:border-[#D4AF62] hover:text-[#F1D99B] transition-colors"
                    >
                      <Navigation className="h-3 w-3 text-[#D4AF62]" />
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
                        trackEvent("whatsapp_click", `Branch Card - ${branch.name}`, branch.id)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#090909] px-3.5 py-2 text-[11px] uppercase tracking-wider text-[#F7F1E8] hover:border-[#25D366] transition-colors"
                    >
                      <MessageCircle className="h-3 w-3 text-[#25D366]" />
                      <span>WhatsApp</span>
                    </a>
                    <Link
                      href={`/contact?branch=${branch.id}`}
                      onClick={() =>
                        trackEvent("branch_select", `Branch Book - ${branch.name}`, branch.id)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#090909] hover:brightness-105 transition-all"
                    >
                      <span>Book</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {cms.brand.showUpcomingBranch && upcomingBranch && (
            <div className="mt-6 rounded-2xl border border-dashed border-[#D4AF62]/35 bg-[#090909]/80 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF62]">
                  Upcoming Location · Subject to Management Confirmation
                </span>
                <h3 className="font-editorial text-lg text-[#F7F1E8]">
                  {upcomingBranch.name} — Coming Soon
                </h3>
                <p className="text-xs text-[#B8B2A8]">{upcomingBranch.notes}</p>
              </div>
              <Link
                href="/branches"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/40 px-4 py-2 text-xs text-[#F1D99B] hover:border-[#D4AF62]"
              >
                <span>View Branch Directory</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* G. PRIVILEGE CLUB PREVIEW */}
      <section className="py-24 border-t border-[#D4AF62]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
              Make Every Visit a Privilege
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
              BEAUTY TRENDZ PRIVILEGE CLUB
            </h2>
            <p className="text-sm sm:text-base text-[#B8B2A8]">
              Enjoy special discounts and exclusive offers throughout the year.
              Detailed tier benefits and cross-branch terms are managed directly
              by salon leadership.
            </p>
          </div>

          <PrivilegeCards3D tiers={cms.privilegeTiers} mode="preview" />

          <div className="mt-10 text-center">
            <Link
              href="/privilege-club"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#090909] hover:brightness-105 transition-all"
            >
              <span>EXPLORE MEMBERSHIP</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* H. REPUTATION & VERIFIED TESTIMONIALS */}
      <section className="py-24 bg-[#141414]/65 border-t border-[#D4AF62]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
                Verified Public Footprint
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
                Trusted Across Four Bengaluru Neighbourhoods
              </h2>
              <p className="text-sm text-[#B8B2A8]">
                We never publish fabricated testimonials. Below are public Google
                Business listing ratings observed across our operational
                branches, alongside verified client reviews approved by
                management.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {operationalBranches.map((b) => (
              <div
                key={b.id}
                className="luxury-surface rounded-2xl p-5 flex items-center justify-between"
              >
                <div>
                  <p className="font-editorial text-base text-[#F7F1E8]">
                    {b.name}
                  </p>
                  <p className="text-xs text-[#B8B2A8]">Public Google Listing</p>
                </div>
                <div className="text-right">
                  <p className="font-editorial text-2xl text-[#F1D99B]">
                    {b.googleRating ? `${b.googleRating} ★` : "Listed"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {publishedTestimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {publishedTestimonials.map((t) => (
                <div key={t.id} className="luxury-surface rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-[#D4AF62]">
                      {t.branchName}
                    </span>
                    {t.rating && (
                      <span className="text-xs text-[#F1D99B]">{t.rating} ★</span>
                    )}
                  </div>
                  <p className="text-sm text-[#F7F1E8]/90 leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="text-xs font-semibold text-[#B8B2A8]">
                    — {t.customerName}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#D4AF62]/20 bg-[#090909]/80 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#F1D99B]">
                  Verified Client Stories Slot
                </p>
                <p className="text-xs text-[#B8B2A8]">
                  Management can publish authenticated, consented customer reviews
                  branch-by-branch directly from the Management CMS.
                </p>
              </div>
              <Link
                href="/admin"
                className="text-xs uppercase tracking-wider text-[#D4AF62] hover:text-[#F1D99B] shrink-0"
              >
                Publish via CMS →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* I. EDITORIAL GALLERY */}
      <section id="gallery" className="py-24 border-t border-[#D4AF62]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
                Visual Atmosphere
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
                Beauty That Reflects You
              </h2>
              <p className="text-sm text-[#B8B2A8]">
                Brand concept gallery styled for Beauty Trendz. Original salon
                interior and stylist photography can be swapped in directly from
                the Admin CMS.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/30 bg-[#141414] px-4 py-2 text-[11px] text-[#B8B2A8]">
              <Camera className="h-3.5 w-3.5 text-[#D4AF62]" />
              <span>Ready for original branch photography</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cms.gallery.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4AF62]/20 bg-[#141414]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF62]">
                    {item.category}
                  </span>
                  <h3 className="font-editorial text-lg text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  {item.isBrandPlaceholder && (
                    <p className="text-[11px] text-[#B8B2A8]/85">
                      {item.captionNote}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. FINAL CTA */}
      <section className="py-24 border-t border-[#D4AF62]/20 burgundy-glow-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-7">
          <p className="font-promotional-script text-3xl text-[#F1D99B]">
            Ready when you are
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFFFFF]">
            YOUR NEXT LOOK STARTS HERE.
          </h2>
          <p className="text-sm sm:text-base text-[#B8B2A8] max-w-2xl mx-auto">
            Choose your nearest Bengaluru branch, submit an appointment request,
            or start a direct WhatsApp conversation with our desk.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/branches"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/50 bg-[#090909]/85 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F1D99B] hover:border-[#F1D99B] transition-all"
            >
              <MapPin className="h-4 w-4 text-[#D4AF62]" />
              <span>Find Your Nearest Branch</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] shadow-lg hover:brightness-105 transition-all"
            >
              <Calendar className="h-4 w-4" />
              <span>Book an Appointment</span>
            </Link>

            <a
              href={buildWhatsAppUrl({
                phone: cms.brand.centralWhatsappNumber,
                branchName: "Bengaluru",
                serviceName: "an appointment enquiry",
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", "Final CTA WhatsApp", "central")
              }
              className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#090909]/85 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F1E8] hover:border-[#25D366] transition-all"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
