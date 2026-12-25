import { NextResponse } from "next/server";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { BLOOM_SAMPLE_REPORT, runLiveSiteAudit } from "@/lib/audit-engine";
import { readDb, writeDb } from "@/lib/db";
import { resolveLocale } from "@/lib/locales";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      password?: string;
      name?: string;
      domain?: string;
      plan?: "explore" | "growth" | "accelerate";
      locale?: string;
    };

    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";
    const name = (body.name || "").trim() || email.split("@")[0];
    const plan = body.plan && ["explore", "growth", "accelerate"].includes(body.plan) ? body.plan : "growth";
    const locale = resolveLocale(body.locale);

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "請輸入有效的 Email。" }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "密碼長度至少需要 6 個字元。" }, { status: 400 });
    }

    const db = readDb();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      return NextResponse.json({ error: "此 Email 已被註冊，請直接登入。" }, { status: 409 });
    }

    const userId = `usr_${Date.now()}`;
    const newUser = {
      id: userId,
      email,
      name,
      passwordHash: hashPassword(password),
      plan,
      dailyDigestHour: "08:00",
      dailyDigestEnabled: true,
      createdAt: new Date().toISOString(),
    };
    db.users.push(newUser);

    // Optional initial site onboarding
    const rawDomain = (body.domain || "").trim();
    if (rawDomain) {
      let report = BLOOM_SAMPLE_REPORT;
      try {
        report = await runLiveSiteAudit(rawDomain);
      } catch {
        report = { ...BLOOM_SAMPLE_REPORT, domain: rawDomain };
      }
      db.sites.push({
        id: `site_${Date.now()}`,
        userId,
        domain: report.domain,
        name: report.pageTitle || report.domain,
        locale,
        platform: "shopify",
        autopilotMode: "review",
        completedFixIds: [],
        latestAudit: report,
        createdAt: new Date().toISOString(),
      });
    }

    writeDb(db);
    await setSessionCookie(userId);

    return NextResponse.json({
      user: { id: newUser.id, email: newUser.email, name: newUser.name, plan: newUser.plan },
    });
  } catch {
    return NextResponse.json({ error: "建立帳號失敗，請稍後再試。" }, { status: 500 });
  }
}
