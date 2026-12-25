import { NextResponse } from "next/server";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import { readDb } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string; demo?: boolean };
    const db = readDb();

    if (body.demo) {
      const demoUser = db.users.find((u) => u.email === "demo@seoexpress.local") ?? db.users[0];
      if (!demoUser) {
        return NextResponse.json({ error: "Demo 帳號尚未初始化。" }, { status: 500 });
      }
      await setSessionCookie(demoUser.id);
      return NextResponse.json({
        user: { id: demoUser.id, email: demoUser.email, name: demoUser.name, plan: demoUser.plan },
      });
    }

    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";

    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Email 或密碼錯誤。" }, { status: 401 });
    }

    await setSessionCookie(user.id);
    return NextResponse.json({
      user: { id: user.id, email: user.email, name: user.name, plan: user.plan },
    });
  } catch {
    return NextResponse.json({ error: "登入過程發生錯誤。" }, { status: 500 });
  }
}
