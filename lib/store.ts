import fs from "fs/promises";
import path from "path";
import { DEFAULT_CMS_DATA } from "./default-cms";
import {
  AnalyticsEvent,
  AppointmentSubmission,
  CmsData,
  MembershipSubmission,
  OfferItem,
  SubmissionsStore,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms.json");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");

const DEFAULT_SUBMISSIONS: SubmissionsStore = {
  appointments: [],
  memberships: [],
  analytics: [],
};

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    await ensureDataDir();
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), "utf-8");
    return fallback;
  }
}

async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await ensureDataDir();
  const tempPath = `${filePath}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tempPath, filePath);
}

export async function getCmsData(): Promise<CmsData> {
  return readJsonFile<CmsData>(CMS_FILE, DEFAULT_CMS_DATA);
}

export async function saveCmsData(nextData: CmsData): Promise<CmsData> {
  const payload: CmsData = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  await writeJsonFile(CMS_FILE, payload);
  return payload;
}

export function isOfferActive(offer: OfferItem, now = new Date()): boolean {
  if (!offer.published) return false;
  if (offer.startsAt) {
    const start = new Date(offer.startsAt);
    if (!Number.isNaN(start.getTime()) && now < start) return false;
  }
  if (offer.expiresAt) {
    const expiry = new Date(offer.expiresAt);
    if (!Number.isNaN(expiry.getTime()) && now > expiry) return false;
  }
  return true;
}

export async function getSubmissionsStore(): Promise<SubmissionsStore> {
  return readJsonFile<SubmissionsStore>(SUBMISSIONS_FILE, DEFAULT_SUBMISSIONS);
}

export async function addAppointmentSubmission(
  item: AppointmentSubmission
): Promise<AppointmentSubmission> {
  const store = await getSubmissionsStore();
  store.appointments.unshift(item);
  await writeJsonFile(SUBMISSIONS_FILE, store);
  return item;
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentSubmission["status"]
): Promise<AppointmentSubmission | null> {
  const store = await getSubmissionsStore();
  const target = store.appointments.find((a) => a.id === id);
  if (!target) return null;
  target.status = status;
  await writeJsonFile(SUBMISSIONS_FILE, store);
  return target;
}

export async function addMembershipSubmission(
  item: MembershipSubmission
): Promise<MembershipSubmission> {
  const store = await getSubmissionsStore();
  store.memberships.unshift(item);
  await writeJsonFile(SUBMISSIONS_FILE, store);
  return item;
}

export async function updateMembershipStatus(
  id: string,
  status: MembershipSubmission["status"]
): Promise<MembershipSubmission | null> {
  const store = await getSubmissionsStore();
  const target = store.memberships.find((m) => m.id === id);
  if (!target) return null;
  target.status = status;
  await writeJsonFile(SUBMISSIONS_FILE, store);
  return target;
}

export async function addAnalyticsEvent(event: AnalyticsEvent): Promise<void> {
  const store = await getSubmissionsStore();
  store.analytics.unshift(event);
  if (store.analytics.length > 2000) {
    store.analytics = store.analytics.slice(0, 2000);
  }
  await writeJsonFile(SUBMISSIONS_FILE, store);
}
