import type { Metadata } from "next";
import { getCmsData, isOfferActive } from "@/lib/store";
import { BookingForm } from "@/components/BookingForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Appointment Booking",
  description:
    "Request an appointment at Beauty Trendz Unisex Salon across Byadarahalli, Sunkadakatte, Kadabagere, and Annapoorneshwari Nagar in Bengaluru.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ branch?: string; service?: string }>;
}) {
  const cms = await getCmsData();
  const params = await searchParams;
  const activeOffers = cms.offers.filter((o) => isOfferActive(o));

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-[#F7F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
            Contact &amp; Appointment Requests
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFFFFF]">
            Book Your Next Salon Visit
          </h1>
          <p className="text-base text-[#B8B2A8]">
            Choose your preferred Bengaluru branch, service, and time window.
            Every submission receives a reference number and is routed to our
            salon desk for confirmation.
          </p>
        </header>

        <BookingForm
          branches={cms.branches}
          services={cms.services}
          offers={activeOffers}
          initialBranchId={params.branch}
          initialServiceName={params.service}
        />
      </div>
    </div>
  );
}
