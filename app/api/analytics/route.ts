import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { isAdminAuthenticated } from "@/lib/auth";
import { addAnalyticsEvent, getSubmissionsStore } from "@/lib/store";
import { AnalyticsEventName } from "@/lib/types";
import { sanitizeText } from "@/lib/validation";

const VALID_EVENTS: AnalyticsEventName[] = [
  "branch_select",
  "phone_click",
  "whatsapp_click",
  "appointment_submit",
  "offer_view",
  "membership_enquiry",
];

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await getSubmissionsStore();
  const counts = VALID_EVENTS.reduce<Record<string, number>>((acc, name) => {
    acc[name] = store.analytics.filter((e) => e.event === name).length;
    return acc;
  }, {});
  return NextResponse.json({
    counts,
    recent: store.analytics.slice(0, 50),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const event = sanitizeText(body.event, 40) as AnalyticsEventName;
    if (!VALID_EVENTS.includes(event)) {
      return NextResponse.json({ error: "Invalid event" }, { status: 400 });
    }

    await addAnalyticsEvent({
      id: crypto.randomUUID(),
      event,
      label: sanitizeText(body.label, 120) || event,
      branchId: sanitizeText(body.branchId, 80) || undefined,
      path: sanitizeText(body.path, 120) || "/",
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
