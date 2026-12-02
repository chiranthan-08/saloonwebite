import { AppointmentSubmission, MembershipSubmission } from "./types";

/**
 * Optional backend notification hook.
 * Supports:
 * 1. Generic CRM/automation webhook via SALON_NOTIFICATION_WEBHOOK_URL
 * 2. Official WhatsApp Business Cloud API template notification via WHATSAPP_CLOUD_TOKEN + WHATSAPP_PHONE_NUMBER_ID + WHATSAPP_ADMIN_RECIPIENT
 * Never fabricates delivery — returns exact dispatch status.
 */
export async function dispatchSalonNotification(
  kind: "appointment" | "membership",
  payload: AppointmentSubmission | MembershipSubmission
): Promise<{ delivered: boolean; channel: string }> {
  const webhookUrl = process.env.SALON_NOTIFICATION_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, payload, timestamp: new Date().toISOString() }),
      });
      if (res.ok) {
        return { delivered: true, channel: "webhook" };
      }
    } catch {
      // Non-blocking: submission is already persisted locally
    }
  }

  const waToken = process.env.WHATSAPP_CLOUD_TOKEN;
  const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const waAdmin = process.env.WHATSAPP_ADMIN_RECIPIENT;

  if (waToken && waPhoneId && waAdmin) {
    try {
      const summaryText =
        kind === "appointment"
          ? `New Beauty Trendz Appointment Request (${payload.referenceNumber}) - Branch: ${(payload as AppointmentSubmission).branchName}, Service: ${(payload as AppointmentSubmission).serviceName}, Guest: ${payload.customerName} (${payload.mobile})`
          : `New Beauty Trendz Privilege Club Enquiry (${payload.referenceNumber}) - Tier: ${(payload as MembershipSubmission).tierName}, Branch: ${(payload as MembershipSubmission).preferredBranchName}, Guest: ${payload.customerName} (${payload.mobile})`;

      const res = await fetch(
        `https://graph.facebook.com/v20.0/${waPhoneId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${waToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: waAdmin,
            type: "text",
            text: { body: summaryText },
          }),
        }
      );
      if (res.ok) {
        return { delivered: true, channel: "whatsapp_cloud" };
      }
    } catch {
      // Non-blocking fallback
    }
  }

  return { delivered: false, channel: "local_queue_only" };
}
