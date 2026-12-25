import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { topic?: string; email?: string; message?: string };
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();
    const topic = (body.topic || "一般諮詢").trim();

    if (!email || !email.includes("@") || !message) {
      return NextResponse.json({ error: "請填寫有效的 Email 與問題內容。" }, { status: 400 });
    }

    const db = readDb();
    const ticket = {
      id: `tkt_${Date.now()}`,
      topic,
      email,
      message,
      createdAt: new Date().toISOString(),
    };
    db.tickets.push(ticket);
    writeDb(db);

    return NextResponse.json({ ok: true, ticketId: ticket.id });
  } catch {
    return NextResponse.json({ error: "伺服器忙碌中，請稍後再試。" }, { status: 500 });
  }
}
