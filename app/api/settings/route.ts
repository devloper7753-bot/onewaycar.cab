import { NextResponse } from "next/server";
import { getDb } from "../../../lib/db";
import { getSession } from "../../../lib/auth";
export async function GET() { if (!getSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); const [rows] = await getDb().execute("SELECT setting_key, setting_value FROM site_settings"); return NextResponse.json(Object.fromEntries((rows as { setting_key: string; setting_value: string }[]).map(row => [row.setting_key, row.setting_value]))); }
export async function PUT(request: Request) { if (!getSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); const settings = await request.json(); const db = getDb(); for (const [key, value] of Object.entries(settings)) await db.execute("INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)", [key, String(value ?? "")]); return NextResponse.json({ ok: true }); }
