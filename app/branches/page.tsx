import type { Metadata } from "next";
import { getCmsData } from "@/lib/store";
import { BranchesClient } from "@/components/BranchesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Branches",
  description:
    "Find Beauty Trendz Unisex Salon branches in Byadarahalli, Sunkadakatte, Kadabagere, and Annapoorneshwari Nagar, Bengaluru.",
};

export default async function BranchesPage() {
  const cms = await getCmsData();

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-[#F7F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
            Bengaluru Branch Directory
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFFFFF]">
            Four Neighbourhood Locations
          </h1>
          <p className="text-base text-[#B8B2A8]">
            Locate your nearest Beauty Trendz salon in Bengaluru—view verified
            landmarks, contact numbers, Google Maps directions, and branch
            enquiry options.
          </p>
        </header>

        <BranchesClient
          branches={cms.branches}
          showUpcoming={cms.brand.showUpcomingBranch}
        />
      </div>
    </div>
  );
}
