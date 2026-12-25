import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
      dailyDigestHour: user.dailyDigestHour,
      dailyDigestEnabled: user.dailyDigestEnabled,
    },
    sites: db.sites.filter((s) => s.userId === user.id),
    articles: db.articles.filter((a) => a.userId === user.id),
    integrations: db.integrations.filter((i) => i.userId === user.id),
  });
}

export async function PATCH(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "請先登入。" }, { status: 401 });
  }
  const body = (await req.json()) as {
    name?: string;
    plan?: "explore" | "growth" | "accelerate";
    dailyDigestHour?: string;
    dailyDigestEnabled?: boolean;
  };
  const db = readDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return NextResponse.json({ error: "找不到帳號。" }, { status: 404 });

  if (body.name?.trim()) user.name = body.name.trim();
  if (body.plan && ["explore", "growth", "accelerate"].includes(body.plan)) user.plan = body.plan;
  if (body.dailyDigestHour) user.dailyDigestHour = body.dailyDigestHour;
  if (typeof body.dailyDigestEnabled === "boolean") user.dailyDigestEnabled = body.dailyDigestEnabled;

  writeDb(db);
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
      dailyDigestHour: user.dailyDigestHour,
      dailyDigestEnabled: user.dailyDigestEnabled,
    },
  });
}
