import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { isAdminAuthenticated } from "@/lib/auth";
import { dispatchSalonNotification } from "@/lib/notifications";
import {
  addMembershipSubmission,
  getCmsData,
  getSubmissionsStore,
  updateMembershipStatus,
} from "@/lib/store";
import { MembershipSubmission, SubmissionStatus } from "@/lib/types";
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
  return NextResponse.json(store.memberships);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    if (sanitizeText(body.website, 100) !== "") {
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }

    const tierId = sanitizeText(body.tierId, 20) as "silver" | "gold" | "diamond";
    const preferredBranchId = sanitizeText(body.preferredBranchId, 80);
    const customerName = sanitizeText(body.customerName, 100);
    const mobileRaw = sanitizeText(body.mobile, 20);
    const email = sanitizeText(body.email, 120);
    const notes = sanitizeText(body.notes, 400);
    const consentAccepted = body.consentAccepted === true;

    if (!tierId || !preferredBranchId || !customerName) {
      return NextResponse.json(
        { error: "Please select a tier, branch, and enter your name." },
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
        { error: "Please accept the membership enquiry consent notice." },
        { status: 400 }
      );
    }

    const cms = await getCmsData();
    const tier = cms.privilegeTiers.find((t) => t.id === tierId);
    const branch = cms.branches.find(
      (b) => b.id === preferredBranchId && b.status === "operational"
    );

    if (!tier || !branch) {
      return NextResponse.json(
        { error: "Invalid membership tier or branch selection." },
        { status: 400 }
      );
    }

    const submission: MembershipSubmission = {
      id: crypto.randomUUID(),
      referenceNumber: generateReferenceNumber("BTPC"),
      tierId: tier.id,
      tierName: `${tier.name} (₹${tier.priceInr})`,
      preferredBranchId: branch.id,
      preferredBranchName: branch.name,
      customerName,
      mobile: normalizeIndianMobile(mobileRaw),
      email: email || undefined,
      notes: notes || undefined,
      consentAccepted: true,
      status: "Awaiting Confirmation",
      createdAt: new Date().toISOString(),
    };

    await addMembershipSubmission(submission);
    const notification = await dispatchSalonNotification("membership", submission);

    return NextResponse.json(
      {
        statusLabel:
          "Privilege Club Enquiry Submitted – Branch Desk Will Confirm Terms & Activation",
        submission,
        notification,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit membership enquiry." },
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
    const updated = await updateMembershipStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Membership enquiry not found." }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update status." }, { status: 500 });
  }
}
