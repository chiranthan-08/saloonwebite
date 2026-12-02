import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { isAdminAuthenticated } from "@/lib/auth";
import { dispatchSalonNotification } from "@/lib/notifications";
import {
  addAppointmentSubmission,
  getCmsData,
  getSubmissionsStore,
  updateAppointmentStatus,
} from "@/lib/store";
import { AppointmentSubmission, SubmissionStatus } from "@/lib/types";
import {
  generateReferenceNumber,
  isValidIndianMobile,
  normalizeIndianMobile,
  sanitizeText,
} from "@/lib/validation";

const VALID_STATUSES: SubmissionStatus[] = [
  "Awaiting Confirmation",
  "Contacted",
  "Confirmed",
  "Cancelled",
];

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await getSubmissionsStore();
  return NextResponse.json(store.appointments);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot spam trap
    if (sanitizeText(body.website, 100) !== "") {
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }

    const branchId = sanitizeText(body.branchId, 80);
    const serviceName = sanitizeText(body.serviceName, 160);
    const customerName = sanitizeText(body.customerName, 100);
    const mobileRaw = sanitizeText(body.mobile, 20);
    const preferredDate = sanitizeText(body.preferredDate, 30);
    const preferredTime = sanitizeText(body.preferredTime, 40);
    const notes = sanitizeText(body.notes, 500);
    const consentAccepted = body.consentAccepted === true;

    if (!branchId || !serviceName || !customerName || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: "Please complete all required appointment fields." },
        { status: 400 }
      );
    }

    if (!isValidIndianMobile(mobileRaw)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (!consentAccepted) {
      return NextResponse.json(
        { error: "Please accept the enquiry and privacy consent notice." },
        { status: 400 }
      );
    }

    const cms = await getCmsData();
    const branch = cms.branches.find((b) => b.id === branchId && b.status === "operational");
    if (!branch) {
      return NextResponse.json(
        { error: "Selected branch is not currently accepting requests." },
        { status: 400 }
      );
    }

    const submission: AppointmentSubmission = {
      id: crypto.randomUUID(),
      referenceNumber: generateReferenceNumber("BT"),
      branchId: branch.id,
      branchName: branch.name,
      serviceName,
      customerName,
      mobile: normalizeIndianMobile(mobileRaw),
      preferredDate,
      preferredTime,
      notes: notes || undefined,
      consentAccepted: true,
      status: "Awaiting Confirmation",
      createdAt: new Date().toISOString(),
    };

    await addAppointmentSubmission(submission);
    const notification = await dispatchSalonNotification("appointment", submission);

    return NextResponse.json(
      {
        statusLabel: "Appointment Request Submitted – Awaiting Confirmation",
        submission,
        notification,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process appointment request. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: string; status?: SubmissionStatus };
    if (!body.id || !body.status || !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
    }
    const updated = await updateAppointmentStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update status." }, { status: 500 });
  }
}
