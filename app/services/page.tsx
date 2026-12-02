import type { Metadata } from "next";
import { getCmsData } from "@/lib/store";
import { ServicesClient } from "@/components/ServicesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Beauty Trendz unisex salon services in Bengaluru: Women's Haircuts & Styling, Men's Grooming & Beard Trim, Skin Care & Hydra Facials, and Keratin Treatments.",
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const cms = await getCmsData();
  const params = await searchParams;

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-[#F7F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
            Service Catalogue
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFFFFF]">
            Tailored Hair, Grooming &amp; Skin Rituals
          </h1>
          <p className="text-base text-[#B8B2A8]">
            Browse Women&apos;s Services, Men&apos;s Services, Skin Care, and Hair Care
            offerings across our Bengaluru locations.
          </p>
        </header>

        <ServicesClient
          services={cms.services}
          branches={cms.branches}
          initialCategory={params.category}
        />
      </div>
    </div>
  );
}
