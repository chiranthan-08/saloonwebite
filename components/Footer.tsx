"use client";

import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { InstagramIcon, YoutubeIcon } from "./SocialIcons";
import { Branch, BrandSettings } from "@/lib/types";
import { formatTelUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics-client";

export function Footer({
  brand,
  branches,
}: {
  brand: BrandSettings;
  branches: Branch[];
}) {
  const operational = branches.filter((b) => b.status === "operational");

  return (
    <footer className="border-t border-[#D4AF62]/20 bg-[#090909] text-[#B8B2A8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#B8B2A8]">
              {brand.aboutIntro}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {brand.instagramUrl && (
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/30 bg-[#141414] px-3.5 py-2 text-xs text-[#F7F1E8] hover:border-[#D4AF62] hover:text-[#F1D99B] transition-colors"
                  aria-label="Beauty Trendz Sunkadakatte Instagram"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D4AF62]" />
                  <span>Instagram</span>
                </a>
              )}
              {brand.youtubeUrl && (
                <a
                  href={brand.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/30 bg-[#141414] px-3.5 py-2 text-xs text-[#F7F1E8] hover:border-[#D4AF62] hover:text-[#F1D99B] transition-colors"
                  aria-label="Beauty Trendz YouTube"
                >
                  <YoutubeIcon className="h-4 w-4 text-[#D4AF62]" />
                  <span>YouTube</span>
                </a>
              )}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-editorial text-base text-[#F1D99B] tracking-wide mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services Catalogue", href: "/services" },
                { label: "Special Offers", href: "/offers" },
                { label: "Our Bengaluru Branches", href: "/branches" },
                { label: "Privilege Club", href: "/privilege-club" },
                { label: "Book Appointment", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F1D99B] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div className="lg:col-span-2">
            <h3 className="font-editorial text-base text-[#F1D99B] tracking-wide mb-4">
              Bengaluru Branches
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {operational.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-xl border border-[#D4AF62]/20 bg-[#141414]/80 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-sm text-[#F7F1E8] font-semibold">
                      {branch.name}
                    </span>
                    {branch.googleRating && (
                      <span className="text-[11px] text-[#F1D99B] border border-[#D4AF62]/30 rounded-full px-2 py-0.5">
                        ★ {branch.googleRating}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#B8B2A8] flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                    <span>{branch.landmark}</span>
                  </p>
                  <a
                    href={formatTelUrl(branch.phone)}
                    onClick={() =>
                      trackEvent("phone_click", branch.name, branch.id)
                    }
                    className="inline-flex items-center gap-1.5 text-xs text-[#F1D99B] hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{branch.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#D4AF62]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8B2A8]/80">
          <p>
            © {new Date().getFullYear()} {brand.brandName}. All rights reserved.{" "}
            {brand.city}.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 hover:text-[#F1D99B] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF62]" />
              <span>Management CMS</span>
            </Link>
            <span>All appointment requests subject to branch confirmation</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
