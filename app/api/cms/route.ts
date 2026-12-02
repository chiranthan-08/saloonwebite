import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCmsData, saveCmsData } from "@/lib/store";
import { CmsData } from "@/lib/types";

export async function GET() {
  try {
    const cms = await getCmsData();
    return NextResponse.json(cms, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to load CMS content." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<CmsData>;
    if (
      !body ||
      !body.brand ||
      !Array.isArray(body.branches) ||
      !Array.isArray(body.services) ||
      !Array.isArray(body.offers) ||
      !Array.isArray(body.privilegeTiers)
    ) {
      return NextResponse.json(
        { error: "Invalid CMS payload structure." },
        { status: 400 }
      );
    }

    const existing = await getCmsData();
    const updated = await saveCmsData({
      ...existing,
      ...body,
      brand: body.brand,
      branches: body.branches,
      services: body.services,
      offers: body.offers,
      privilegeTiers: body.privilegeTiers,
      testimonials: Array.isArray(body.testimonials)
        ? body.testimonials
        : existing.testimonials,
      gallery: Array.isArray(body.gallery) ? body.gallery : existing.gallery,
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "Failed to save CMS data." },
      { status: 500 }
    );
  }
}
