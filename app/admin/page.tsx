import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCmsData, getSubmissionsStore } from "@/lib/store";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Management CMS",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  const cms = await getCmsData();
  const store = authed
    ? await getSubmissionsStore()
    : { appointments: [], memberships: [], analytics: [] };

  const counts = {
    branch_select: store.analytics.filter((e) => e.event === "branch_select")
      .length,
    phone_click: store.analytics.filter((e) => e.event === "phone_click").length,
    whatsapp_click: store.analytics.filter((e) => e.event === "whatsapp_click")
      .length,
    appointment_submit: store.analytics.filter(
      (e) => e.event === "appointment_submit"
    ).length,
    offer_view: store.analytics.filter((e) => e.event === "offer_view").length,
    membership_enquiry: store.analytics.filter(
      (e) => e.event === "membership_enquiry"
    ).length,
  };

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-[#F7F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4AF62]">
            Beauty Trendz Operations
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#FFFFFF]">
            Content Management &amp; Enquiry Desk
          </h1>
          <p className="text-sm text-[#B8B2A8] max-w-2xl">
            Manage branch addresses, phone lines, services, offers, expiry dates,
            Privilege Club terms, verified reviews, and incoming client enquiries.
          </p>
        </header>

        <AdminDashboard
          initialAuthed={authed}
          initialCms={cms}
          initialAppointments={store.appointments}
          initialMemberships={store.memberships}
          initialAnalyticsCounts={counts}
          initialRecentAnalytics={store.analytics.slice(0, 30)}
        />
      </div>
    </div>
  );
}
