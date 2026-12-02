"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Calendar, Globe } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Special Offers", href: "/offers" },
  { label: "Our Branches", href: "/branches" },
  { label: "Privilege Club", href: "/privilege-club" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ kannadaEnabled = false }: { kannadaEnabled?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [langHintOpen, setLangHintOpen] = useState(false);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090909]/92 backdrop-blur-md border-b border-[#D4AF62]/20 shadow-lg shadow-black/40"
          : "bg-gradient-to-b from-[#090909]/90 via-[#090909]/55 to-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : !item.href.includes("#") && pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs uppercase tracking-[0.16em] transition-colors relative py-2 ${
                    active
                      ? "text-[#F1D99B]"
                      : "text-[#F7F1E8]/80 hover:text-[#D4AF62]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF62] to-transparent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher Stub (ready for reviewed Kannada copy) */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setLangHintOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/25 bg-[#141414]/80 px-3 py-1.5 text-[11px] tracking-wider uppercase text-[#B8B2A8] hover:text-[#F1D99B] hover:border-[#D4AF62]/60 transition-colors"
                aria-label="Language options"
                title="English / Kannada language readiness"
              >
                <Globe className="h-3.5 w-3.5 text-[#D4AF62]" />
                <span>EN</span>
              </button>
              {langHintOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl border border-[#D4AF62]/30 bg-[#141414] p-3 text-xs text-[#B8B2A8] shadow-2xl">
                  <p className="font-semibold text-[#F1D99B] mb-1">
                    Language Support
                  </p>
                  <p>
                    {kannadaEnabled
                      ? "English & ಕನ್ನಡ active."
                      : "English active. ಕನ್ನಡ (Kannada) translation slot is ready and awaiting management-reviewed copy."}
                  </p>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#090909] shadow-[0_0_24px_rgba(212,175,98,0.28)] hover:brightness-105 transition-all"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Book an Appointment</span>
            </Link>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              className="xl:hidden inline-flex items-center justify-center rounded-full border border-[#D4AF62]/35 bg-[#141414]/90 p-2.5 text-[#F7F1E8] hover:border-[#D4AF62] transition-colors"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden border-t border-[#D4AF62]/20 bg-[#090909]/98 backdrop-blur-xl"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-7xl px-4 py-6 flex flex-col gap-2"
            >
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.includes("#") && pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    className={`rounded-lg px-4 py-3 text-sm uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? "bg-[#141414] text-[#F1D99B] border border-[#D4AF62]/30"
                        : "text-[#F7F1E8]/85 hover:bg-[#141414] hover:text-[#D4AF62]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={() => setOpenForPath(null)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909]"
              >
                <Calendar className="h-4 w-4" />
                <span>Book an Appointment</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
