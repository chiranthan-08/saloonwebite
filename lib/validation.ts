export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const cleaned = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function sanitizeText(value: unknown, maxLen = 400): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export function generateReferenceNumber(prefix: "BT" | "BTPC"): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const randPart = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${datePart}-${randPart}`;
}
