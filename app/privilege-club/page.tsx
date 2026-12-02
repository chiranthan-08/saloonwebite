import type { Metadata } from "next";
import { getCmsData } from "@/lib/store";
import { PrivilegeClubClient } from "@/components/PrivilegeClubClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privilege Club",
  description:
    "Explore the Beauty Trendz Privilege Club: Silver (₹99), Gold (₹499), and Diamond (₹999) memberships in Bengaluru.",
};

export default async function PrivilegeClubPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string }>;
}) {
  const cms = await getCmsData();
  const params = await searchParams;

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-[#F7F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
            Beauty Trendz Privilege Club
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFFFFF]">
            MORE THAN A VISIT. A PRIVILEGE.
          </h1>
          <p className="text-base text-[#B8B2A8]">
            Three membership tiers—Silver (₹99), Gold (₹499), and Diamond
            (₹999)—designed to reward regular guests with year-round discounts
            and exclusive offers once finalised by management.
          </p>
        </header>

        <PrivilegeClubClient
          tiers={cms.privilegeTiers}
          branches={cms.branches}
          initialTierId={params.tier}
        />
      </div>
    </div>
  );
}
