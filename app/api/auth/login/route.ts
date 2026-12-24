import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "../../../../lib/db";
import { createSession } from "../../../../lib/auth";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const [rows] = await getDb().execute("SELECT id, email, password_hash FROM admin_users WHERE email = ? AND is_active = 1 LIMIT 1", [String(email).trim().toLowerCase()]);
    const user = (rows as { id: number; email: string; password_hash: string }[])[0];
    if (!user || !(await bcrypt.compare(String(password), user.password_hash))) return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    await getDb().execute("UPDATE admin_users SET last_login_at = NOW() WHERE id = ?", [user.id]);
    createSession(user.email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin login failed", error);
    return NextResponse.json({ error: "Database connection failed. Check your .env settings." }, { status: 500 });
  }
}
