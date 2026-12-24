import { NextResponse } from "next/server";
import { getSession } from "../../../../lib/auth";
export async function GET() { const session = getSession(); return session ? NextResponse.json({ authenticated: true, email: session.email }) : NextResponse.json({ authenticated: false }, { status: 401 }); }
