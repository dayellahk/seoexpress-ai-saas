import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";

export async function POST(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "請先登入。" }, { status: 401 });

  const body = (await req.json()) as {
    siteId?: string;
    platform?: "shopify" | "wix" | "wordpress" | "cafe24" | "shopline" | "webhook";
    storeUrl?: string;
    apiKey?: string;
  };

  if (!body.siteId || !body.platform || !body.storeUrl?.trim() || !body.apiKey?.trim()) {
    return NextResponse.json({ error: "請完整填寫平台、商店網址與 API 金鑰。" }, { status: 400 });
  }

  const db = readDb();
  const site = db.sites.find((s) => s.id === body.siteId && s.userId === userId);
  if (!site) return NextResponse.json({ error: "找不到對應網站。" }, { status: 404 });

  const key = body.apiKey.trim();
  const masked = key.length > 8 ? `${key.slice(0, 4)}••••••••${key.slice(-4)}` : "••••••••";

  const existing = db.integrations.find(
    (i) => i.userId === userId && i.siteId === body.siteId && i.platform === body.platform
  );

  if (existing) {
    existing.storeUrl = body.storeUrl.trim();
    existing.apiKeyMasked = masked;
    existing.connected = true;
    existing.lastSyncedAt = new Date().toISOString();
    writeDb(db);
    return NextResponse.json({ integration: existing });
  }

  const integration = {
    id: `int_${Date.now()}`,
    userId,
    siteId: body.siteId,
    platform: body.platform,
    storeUrl: body.storeUrl.trim(),
    apiKeyMasked: masked,
    connected: true,
    lastSyncedAt: new Date().toISOString(),
  };
  db.integrations.push(integration);
  writeDb(db);
  return NextResponse.json({ integration });
}
