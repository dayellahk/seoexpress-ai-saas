import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth";
import { runLiveSiteAudit } from "@/lib/audit-engine";
import { readDb, writeDb } from "@/lib/db";
import { resolveLocale } from "@/lib/locales";

export async function POST(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "請先登入。" }, { status: 401 });

  try {
    const body = (await req.json()) as {
      domain?: string;
      name?: string;
      locale?: string;
      platform?: "shopify" | "wix" | "wordpress" | "shopline" | "custom";
    };
    if (!body.domain?.trim()) {
      return NextResponse.json({ error: "請輸入網站網域。" }, { status: 400 });
    }

    const report = await runLiveSiteAudit(body.domain.trim());
    const db = readDb();
    const site = {
      id: `site_${Date.now()}`,
      userId,
      domain: report.domain,
      name: body.name?.trim() || report.pageTitle || report.domain,
      locale: resolveLocale(body.locale),
      platform: body.platform || "shopify",
      autopilotMode: "review" as const,
      completedFixIds: [],
      latestAudit: report,
      createdAt: new Date().toISOString(),
    };
    db.sites.push(site);
    writeDb(db);
    return NextResponse.json({ site });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "無法新增網站。" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "請先登入。" }, { status: 401 });

  const body = (await req.json()) as {
    siteId?: string;
    toggleFixId?: string;
    autopilotMode?: "review" | "autopilot";
    rescan?: boolean;
  };
  const db = readDb();
  const site = db.sites.find((s) => s.id === body.siteId && s.userId === userId);
  if (!site) return NextResponse.json({ error: "找不到該網站。" }, { status: 404 });

  if (body.toggleFixId) {
    const exists = site.completedFixIds.includes(body.toggleFixId);
    site.completedFixIds = exists
      ? site.completedFixIds.filter((id) => id !== body.toggleFixId)
      : [...site.completedFixIds, body.toggleFixId];
  }

  if (body.autopilotMode) {
    site.autopilotMode = body.autopilotMode;
  }

  if (body.rescan) {
    site.latestAudit = await runLiveSiteAudit(site.domain);
  }

  writeDb(db);
  return NextResponse.json({ site });
}
