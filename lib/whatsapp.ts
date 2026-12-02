export function formatWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

export function buildWhatsAppUrl(params: {
  phone: string;
  branchName?: string;
  serviceName?: string;
  customMessage?: string;
}): string {
  const number = formatWhatsAppNumber(params.phone);
  const branchText = params.branchName || "nearest branch";
  const serviceText = params.serviceName || "salon services";

  const message =
    params.customMessage ||
    `Hello Beauty Trendz, I would like to enquire about an appointment at your ${branchText} branch. I am interested in ${serviceText}.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formatTelUrl(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `tel:+91${digits}`;
  return `tel:+${digits}`;
}
