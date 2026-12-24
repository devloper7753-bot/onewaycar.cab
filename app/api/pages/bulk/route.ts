import { NextResponse } from "next/server";
import { getSession } from "../../../../lib/auth";
import { getDb } from "../../../../lib/db";

export async function POST(request: Request) {
  if (!getSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { pages } = await request.json();
    if (!Array.isArray(pages) || !pages.length) return NextResponse.json({ error: "No pages supplied" }, { status: 400 });
    const db = getDb();
    for (const page of pages) {
      await db.execute("INSERT INTO seo_pages (slug, title, meta_description, status) VALUES (?, ?, ?, 'draft') ON DUPLICATE KEY UPDATE title = VALUES(title), meta_description = VALUES(meta_description), updated_at = NOW()", [page.slug, page.title, page.description]);
    }
    return NextResponse.json({ ok: true, count: pages.length });
  } catch (error) { console.error("Bulk page creation failed", error); return NextResponse.json({ error: "Could not save pages to MySQL" }, { status: 500 }); }
}
