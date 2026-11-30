import { NextResponse } from "next/server";
import { readDb, requireLoginJournalSession } from "@/lib/db";

const pageSize = 50;

export async function GET(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  try {
    await requireLoginJournalSession();
    const page = Number(new URL(request.url).searchParams.get("page") ?? "1");
    if (!Number.isSafeInteger(page) || page < 1 || page > 1_000_000) {
      return NextResponse.json({ error: "Geçersiz sayfa." }, { status: 400, headers });
    }
    const db = await readDb();
    const offset = (page - 1) * pageSize;
    const records = [...db.logins]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id))
      .slice(offset, offset + pageSize + 1);
    return NextResponse.json({
      events: records.slice(0, pageSize).map(({ method, createdAt }) => ({ method, createdAt })),
      hasMore: records.length > pageSize
    }, { headers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "JOURNAL_REAUTH_REQUIRED") {
      return NextResponse.json({ error: "Yeniden giriş yapmanız gerekiyor." }, { status: 401, headers });
    }
    if (message === "UNAUTHENTICATED") {
      return NextResponse.json({ error: "Oturum açmanız gerekiyor." }, { status: 401, headers });
    }
    if (message === "FORBIDDEN") {
      return NextResponse.json({ error: "Yönetici yetkisi gerekiyor." }, { status: 403, headers });
    }
    return NextResponse.json({ error: "Giriş günlüğü yüklenemedi." }, { status: 503, headers });
  }
}
