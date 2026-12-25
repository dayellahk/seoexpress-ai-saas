import { NextResponse } from "next/server";
import { runLiveSiteAudit } from "@/lib/audit-engine";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { domain?: string };
    if (!body.domain || !body.domain.trim()) {
      return NextResponse.json({ error: "請輸入有效的網站網址（例如 yourshop.com）。" }, { status: 400 });
    }
    const report = await runLiveSiteAudit(body.domain.trim());
    return NextResponse.json({ report });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "掃描失敗，請確認網域格式。" },
      { status: 400 }
    );
  }
}
