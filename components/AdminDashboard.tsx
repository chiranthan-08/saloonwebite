"use client";

import { useState } from "react";
import {
  BarChart3,
  Building2,
  Calendar,
  Crown,
  Lock,
  LogOut,
  MessageSquarePlus,
  Save,
  Scissors,
  Sparkles,
  Tag,
  CheckCircle2,
} from "lucide-react";
import {
  AnalyticsEvent,
  AppointmentSubmission,
  CmsData,
  MembershipSubmission,
  SubmissionStatus,
} from "@/lib/types";

const STATUS_OPTIONS: SubmissionStatus[] = [
  "Awaiting Confirmation",
  "Contacted",
  "Confirmed",
  "Cancelled",
];

type AdminTab =
  | "enquiries"
  | "branches"
  | "services"
  | "offers"
  | "privilege"
  | "testimonials"
  | "brand"
  | "analytics";

export function AdminDashboard({
  initialAuthed,
  initialCms,
  initialAppointments,
  initialMemberships,
  initialAnalyticsCounts,
  initialRecentAnalytics,
}: {
  initialAuthed: boolean;
  initialCms: CmsData;
  initialAppointments: AppointmentSubmission[];
  initialMemberships: MembershipSubmission[];
  initialAnalyticsCounts: Record<string, number>;
  initialRecentAnalytics: AnalyticsEvent[];
}) {
  const [authed, setAuthed] = useState(initialAuthed);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>("enquiries");
  const [cms, setCms] = useState<CmsData>(initialCms);
  const [appointments, setAppointments] =
    useState<AppointmentSubmission[]>(initialAppointments);
  const [memberships, setMemberships] =
    useState<MembershipSubmission[]>(initialMemberships);
  const [analyticsCounts, setAnalyticsCounts] = useState(initialAnalyticsCounts);
  const [recentAnalytics, setRecentAnalytics] = useState(initialRecentAnalytics);

  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Quick testimonial composer
  const [newTestimonialName, setNewTestimonialName] = useState("");
  const [newTestimonialBranch, setNewTestimonialBranch] = useState(
    initialCms.branches[0]?.id || "byadarahalli"
  );
  const [newTestimonialQuote, setNewTestimonialQuote] = useState("");
  const [newTestimonialRating, setNewTestimonialRating] = useState("5");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
      } else {
        setAuthed(true);
        // Load protected operational lists after login
        const [apptRes, memRes, anaRes] = await Promise.all([
          fetch("/api/appointments"),
          fetch("/api/memberships"),
          fetch("/api/analytics"),
        ]);
        if (apptRes.ok) setAppointments(await apptRes.json());
        if (memRes.ok) setMemberships(await memRes.json());
        if (anaRes.ok) {
          const anaData = await anaRes.json();
          setAnalyticsCounts(anaData.counts || {});
          setRecentAnalytics(anaData.recent || []);
        }
      }
    } catch {
      setAuthError("Unable to reach authentication server.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false);
    setPassword("");
  };

  const handleSaveCms = async (nextCms: CmsData = cms) => {
    setSaving(true);
    setSaveNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextCms),
      });
      if (res.ok) {
        const updated = (await res.json()) as CmsData;
        setCms(updated);
        setSaveNotice("Changes saved to live CMS.");
      } else {
        setSaveNotice("Failed to save CMS changes.");
      }
    } catch {
      setSaveNotice("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const updateApptStatus = async (id: string, status: SubmissionStatus) => {
    const res = await fetch("/api/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
    }
  };

  const updateMembershipStatus = async (
    id: string,
    status: SubmissionStatus
  ) => {
    const res = await fetch("/api/memberships", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setMemberships((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonialName.trim() || !newTestimonialQuote.trim()) return;
    const branch = cms.branches.find((b) => b.id === newTestimonialBranch);
    const nextCms: CmsData = {
      ...cms,
      testimonials: [
        {
          id: `t-${Date.now()}`,
          customerName: newTestimonialName.trim(),
          branchId: newTestimonialBranch,
          branchName: branch?.name || "Bengaluru",
          quote: newTestimonialQuote.trim(),
          rating: Number(newTestimonialRating) || 5,
          verifiedByManagement: true,
          published: true,
          sourceLabel: "Verified by Management",
        },
        ...cms.testimonials,
      ],
    };
    setCms(nextCms);
    setNewTestimonialName("");
    setNewTestimonialQuote("");
    await handleSaveCms(nextCms);
  };

  if (!authed) {
    return (
      <div className="mx-auto max-w-md luxury-surface rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF62]/40 bg-[#090909]">
            <Lock className="h-5 w-5 text-[#D4AF62]" />
          </span>
          <div>
            <h2 className="font-editorial text-2xl text-[#FFFFFF]">
              Management CMS Sign In
            </h2>
            <p className="text-xs text-[#B8B2A8]">
              Protected portal for Beauty Trendz staff &amp; owners
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs uppercase tracking-wider text-[#B8B2A8] mb-1.5"
            >
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter management password"
              className="w-full rounded-xl border border-[#D4AF62]/30 bg-[#090909] px-4 py-3 text-sm text-[#F7F1E8] focus:border-[#D4AF62] focus:outline-none"
            />
          </div>

          {authError && (
            <p className="rounded-xl border border-[#A82337] bg-[#781F32]/30 px-4 py-2.5 text-xs text-[#F7F1E8]">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={authLoading}
            className="w-full rounded-full bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] hover:brightness-105"
          >
            {authLoading ? "Verifying..." : "Unlock Management CMS"}
          </button>
        </form>

        <p className="text-[11px] text-[#B8B2A8]/80">
          Configure <code className="text-[#F1D99B]">ADMIN_PASSWORD</code> and{" "}
          <code className="text-[#F1D99B]">ADMIN_SESSION_SECRET</code> in your
          deployment environment variables before going live.
        </p>
      </div>
    );
  }

  const TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "enquiries",
      label: `Enquiries (${appointments.length + memberships.length})`,
      icon: <Calendar className="h-3.5 w-3.5" />,
    },
    {
      id: "branches",
      label: "Branches",
      icon: <Building2 className="h-3.5 w-3.5" />,
    },
    {
      id: "services",
      label: "Services",
      icon: <Scissors className="h-3.5 w-3.5" />,
    },
    {
      id: "offers",
      label: "Offers",
      icon: <Tag className="h-3.5 w-3.5" />,
    },
    {
      id: "privilege",
      label: "Privilege Club",
      icon: <Crown className="h-3.5 w-3.5" />,
    },
    {
      id: "testimonials",
      label: "Reviews",
      icon: <MessageSquarePlus className="h-3.5 w-3.5" />,
    },
    {
      id: "brand",
      label: "Brand",
      icon: <Sparkles className="h-3.5 w-3.5" />,
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#D4AF62]/25 bg-[#141414] p-4">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs transition-all ${
                tab === t.id
                  ? "bg-gradient-to-r from-[#D4AF62] to-[#F1D99B] text-[#090909] font-semibold"
                  : "border border-[#D4AF62]/20 bg-[#090909] text-[#B8B2A8] hover:text-[#F1D99B]"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {tab !== "enquiries" && tab !== "analytics" && (
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSaveCms(cms)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF62] px-4 py-2 text-xs font-semibold text-[#090909] hover:brightness-105 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving..." : "Save CMS"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/30 px-3.5 py-2 text-xs text-[#B8B2A8] hover:text-[#F7F1E8]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {saveNotice && (
        <div className="rounded-xl border border-[#D4AF62]/40 bg-[#141414] px-4 py-3 text-xs text-[#F1D99B] flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#D4AF62]" />
          <span>{saveNotice}</span>
        </div>
      )}

      {/* TAB: ENQUIRIES */}
      {tab === "enquiries" && (
        <div className="space-y-8">
          <section className="luxury-surface rounded-2xl p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#FFFFFF]">
              Appointment Requests ({appointments.length})
            </h2>
            {appointments.length === 0 ? (
              <p className="text-sm text-[#B8B2A8]">
                No appointment requests received yet.
              </p>
            ) : (
              <div className="space-y-3">
                {appointments.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#D4AF62]/20 bg-[#090909] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1">
                      <p className="text-[#F1D99B] font-semibold">
                        {item.referenceNumber} · {item.branchName}
                      </p>
                      <p className="text-sm text-[#FFFFFF]">
                        {item.customerName} ({item.mobile})
                      </p>
                      <p className="text-[#B8B2A8]">
                        {item.serviceName} · {item.preferredDate} ·{" "}
                        {item.preferredTime}
                      </p>
                      {item.notes && (
                        <p className="text-[#B8B2A8]/80 italic">
                          Note: {item.notes}
                        </p>
                      )}
                    </div>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateApptStatus(
                          item.id,
                          e.target.value as SubmissionStatus
                        )
                      }
                      className="rounded-full border border-[#D4AF62]/35 bg-[#141414] px-3 py-2 text-xs text-[#F7F1E8]"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="luxury-surface rounded-2xl p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#FFFFFF]">
              Privilege Club Enquiries ({memberships.length})
            </h2>
            {memberships.length === 0 ? (
              <p className="text-sm text-[#B8B2A8]">
                No Privilege Club enquiries received yet.
              </p>
            ) : (
              <div className="space-y-3">
                {memberships.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#D4AF62]/20 bg-[#090909] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1">
                      <p className="text-[#F1D99B] font-semibold">
                        {item.referenceNumber} · {item.tierName}
                      </p>
                      <p className="text-sm text-[#FFFFFF]">
                        {item.customerName} ({item.mobile})
                      </p>
                      <p className="text-[#B8B2A8]">
                        Preferred Branch: {item.preferredBranchName}
                      </p>
                    </div>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateMembershipStatus(
                          item.id,
                          e.target.value as SubmissionStatus
                        )
                      }
                      className="rounded-full border border-[#D4AF62]/35 bg-[#141414] px-3 py-2 text-xs text-[#F7F1E8]"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB: BRANCHES */}
      {tab === "branches" && (
        <div className="space-y-6">
          {cms.branches.map((branch, idx) => (
            <div
              key={branch.id}
              className="luxury-surface rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-xl text-[#F1D99B]">
                  {branch.name}
                </h3>
                <select
                  value={branch.status}
                  onChange={(e) => {
                    const next = [...cms.branches];
                    next[idx] = {
                      ...branch,
                      status: e.target.value as "operational" | "upcoming",
                    };
                    setCms({ ...cms, branches: next });
                  }}
                  className="rounded-full border border-[#D4AF62]/30 bg-[#090909] px-3 py-1.5 text-xs text-[#F7F1E8]"
                >
                  <option value="operational">Operational</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Landmark</span>
                  <input
                    value={branch.landmark}
                    onChange={(e) => {
                      const next = [...cms.branches];
                      next[idx] = { ...branch, landmark: e.target.value };
                      setCms({ ...cms, branches: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Phone Number</span>
                  <input
                    value={branch.phone}
                    onChange={(e) => {
                      const next = [...cms.branches];
                      next[idx] = { ...branch, phone: e.target.value };
                      setCms({ ...cms, branches: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">WhatsApp Number (with 91)</span>
                  <input
                    value={branch.whatsappNumber}
                    onChange={(e) => {
                      const next = [...cms.branches];
                      next[idx] = { ...branch, whatsappNumber: e.target.value };
                      setCms({ ...cms, branches: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Opening Hours</span>
                  <input
                    value={branch.openingHours}
                    onChange={(e) => {
                      const next = [...cms.branches];
                      next[idx] = {
                        ...branch,
                        openingHours: e.target.value,
                        hoursVerified: true,
                      };
                      setCms({ ...cms, branches: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1 sm:col-span-2">
                  <span className="text-[#B8B2A8]">Verified Street Address</span>
                  <input
                    value={branch.streetAddress}
                    onChange={(e) => {
                      const next = [...cms.branches];
                      next[idx] = {
                        ...branch,
                        streetAddress: e.target.value,
                        addressVerified: true,
                      };
                      setCms({ ...cms, branches: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB: SERVICES */}
      {tab === "services" && (
        <div className="space-y-4">
          {cms.services.map((service, idx) => (
            <div
              key={service.id}
              className="luxury-surface rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"
            >
              <label className="space-y-1">
                <span className="text-[#B8B2A8]">Service Title</span>
                <input
                  value={service.name}
                  onChange={(e) => {
                    const next = [...cms.services];
                    next[idx] = { ...service, name: e.target.value };
                    setCms({ ...cms, services: next });
                  }}
                  className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#B8B2A8]">Approved Price Label</span>
                <input
                  value={service.priceLabel}
                  onChange={(e) => {
                    const next = [...cms.services];
                    next[idx] = {
                      ...service,
                      priceLabel: e.target.value,
                      priceVerified: true,
                    };
                    setCms({ ...cms, services: next });
                  }}
                  className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#B8B2A8]">Confirmed Duration</span>
                <input
                  value={service.durationLabel}
                  onChange={(e) => {
                    const next = [...cms.services];
                    next[idx] = {
                      ...service,
                      durationLabel: e.target.value,
                      durationVerified: true,
                    };
                    setCms({ ...cms, services: next });
                  }}
                  className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                />
              </label>
            </div>
          ))}
        </div>
      )}

      {/* TAB: OFFERS */}
      {tab === "offers" && (
        <div className="space-y-4">
          {cms.offers.map((offer, idx) => (
            <div
              key={offer.id}
              className="luxury-surface rounded-2xl p-6 space-y-4 text-xs"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-editorial text-lg text-[#F1D99B]">
                  {offer.title}
                </h3>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={offer.published}
                    onChange={(e) => {
                      const next = [...cms.offers];
                      next[idx] = { ...offer, published: e.target.checked };
                      setCms({ ...cms, offers: next });
                    }}
                    className="accent-[#D4AF62]"
                  />
                  <span>Published</span>
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Price / Discount Label</span>
                  <input
                    value={offer.priceLabel}
                    onChange={(e) => {
                      const next = [...cms.offers];
                      next[idx] = { ...offer, priceLabel: e.target.value };
                      setCms({ ...cms, offers: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Branch Eligibility Label</span>
                  <input
                    value={offer.eligibilityLabel}
                    onChange={(e) => {
                      const next = [...cms.offers];
                      next[idx] = { ...offer, eligibilityLabel: e.target.value };
                      setCms({ ...cms, offers: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Auto-Expiry Date (YYYY-MM-DD)</span>
                  <input
                    type="date"
                    value={offer.expiresAt ? offer.expiresAt.slice(0, 10) : ""}
                    onChange={(e) => {
                      const next = [...cms.offers];
                      next[idx] = {
                        ...offer,
                        expiresAt: e.target.value || undefined,
                      };
                      setCms({ ...cms, offers: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB: PRIVILEGE CLUB */}
      {tab === "privilege" && (
        <div className="space-y-5">
          {cms.privilegeTiers.map((tier, idx) => (
            <div
              key={tier.id}
              className="luxury-surface rounded-2xl p-6 space-y-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-xl text-[#F1D99B]">
                  {tier.name} (₹{tier.priceInr})
                </h3>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tier.benefitsConfirmed}
                    onChange={(e) => {
                      const next = [...cms.privilegeTiers];
                      next[idx] = {
                        ...tier,
                        benefitsConfirmed: e.target.checked,
                      };
                      setCms({ ...cms, privilegeTiers: next });
                    }}
                    className="accent-[#D4AF62]"
                  />
                  <span>Benefits Confirmed by Owner</span>
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Validity Period</span>
                  <input
                    value={tier.validityPeriod}
                    onChange={(e) => {
                      const next = [...cms.privilegeTiers];
                      next[idx] = { ...tier, validityPeriod: e.target.value };
                      setCms({ ...cms, privilegeTiers: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[#B8B2A8]">Branch Availability</span>
                  <input
                    value={tier.branchAvailability}
                    onChange={(e) => {
                      const next = [...cms.privilegeTiers];
                      next[idx] = {
                        ...tier,
                        branchAvailability: e.target.value,
                      };
                      setCms({ ...cms, privilegeTiers: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
                <label className="space-y-1 sm:col-span-2">
                  <span className="text-[#B8B2A8]">
                    Confirmed Benefits (one per line)
                  </span>
                  <textarea
                    rows={3}
                    value={tier.benefits.join("\n")}
                    onChange={(e) => {
                      const next = [...cms.privilegeTiers];
                      next[idx] = {
                        ...tier,
                        benefits: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setCms({ ...cms, privilegeTiers: next });
                    }}
                    className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB: TESTIMONIALS */}
      {tab === "testimonials" && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddTestimonial}
            className="luxury-surface rounded-2xl p-6 space-y-4 text-xs"
          >
            <h3 className="font-editorial text-xl text-[#FFFFFF]">
              Publish Verified Customer Testimonial
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                required
                placeholder="Customer name"
                value={newTestimonialName}
                onChange={(e) => setNewTestimonialName(e.target.value)}
                className="rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
              />
              <select
                value={newTestimonialBranch}
                onChange={(e) => setNewTestimonialBranch(e.target.value)}
                className="rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
              >
                {cms.branches
                  .filter((b) => b.status === "operational")
                  .map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
              </select>
              <select
                value={newTestimonialRating}
                onChange={(e) => setNewTestimonialRating(e.target.value)}
                className="rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
              </select>
            </div>
            <textarea
              required
              rows={2}
              placeholder="Exact verified client quote..."
              value={newTestimonialQuote}
              onChange={(e) => setNewTestimonialQuote(e.target.value)}
              className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
            />
            <button
              type="submit"
              className="rounded-full bg-[#D4AF62] px-5 py-2.5 text-xs font-semibold text-[#090909]"
            >
              Publish Verified Review
            </button>
          </form>

          <div className="space-y-3">
            {cms.testimonials.map((t) => (
              <div
                key={t.id}
                className="luxury-surface rounded-xl p-4 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <p className="text-[#F1D99B] font-semibold">
                    {t.customerName} · {t.branchName}
                  </p>
                  <p className="text-[#B8B2A8]">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = {
                      ...cms,
                      testimonials: cms.testimonials.filter(
                        (item) => item.id !== t.id
                      ),
                    };
                    setCms(next);
                  }}
                  className="text-[#A82337] hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: BRAND */}
      {tab === "brand" && (
        <div className="luxury-surface rounded-2xl p-6 space-y-4 text-xs">
          <h3 className="font-editorial text-xl text-[#FFFFFF]">
            Brand Settings &amp; Global Copy
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-[#B8B2A8]">Hero Announcement Strip</span>
              <input
                value={cms.brand.heroAnnouncement}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    brand: { ...cms.brand, heroAnnouncement: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#B8B2A8]">Central WhatsApp Number</span>
              <input
                value={cms.brand.centralWhatsappNumber}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    brand: {
                      ...cms.brand,
                      centralWhatsappNumber: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
              />
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="text-[#B8B2A8]">About Introduction</span>
              <textarea
                rows={3}
                value={cms.brand.aboutIntro}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    brand: { ...cms.brand, aboutIntro: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#D4AF62]/25 bg-[#090909] px-3 py-2 text-[#F7F1E8]"
              />
            </label>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={cms.brand.showUpcomingBranch}
              onChange={(e) =>
                setCms({
                  ...cms,
                  brand: {
                    ...cms.brand,
                    showUpcomingBranch: e.target.checked,
                  },
                })
              }
              className="accent-[#D4AF62]"
            />
            <span>Show Upcoming Andrahalli Branch Notice</span>
          </label>
        </div>
      )}

      {/* TAB: ANALYTICS */}
      {tab === "analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(analyticsCounts).map(([key, count]) => (
              <div key={key} className="luxury-surface rounded-2xl p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#D4AF62]">
                  {key.replace("_", " ")}
                </p>
                <p className="font-editorial text-3xl text-[#FFFFFF] mt-2">
                  {count}
                </p>
              </div>
            ))}
          </div>

          <div className="luxury-surface rounded-2xl p-6 space-y-3">
            <h3 className="font-editorial text-xl text-[#FFFFFF]">
              Recent Conversion Events
            </h3>
            {recentAnalytics.length === 0 ? (
              <p className="text-xs text-[#B8B2A8]">
                No interaction events logged yet.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                {recentAnalytics.slice(0, 20).map((evt) => (
                  <div
                    key={evt.id}
                    className="flex items-center justify-between border-b border-[#D4AF62]/10 pb-2 text-[#B8B2A8]"
                  >
                    <span>
                      <strong className="text-[#F1D99B]">{evt.event}</strong> —{" "}
                      {evt.label}
                    </span>
                    <span>{new Date(evt.createdAt).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
