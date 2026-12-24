import { NextResponse } from "next/server";
import { getDb } from "../../../lib/db";
import { getSession } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    if (!data.pickup || !data.drop || !data.travelDate) return NextResponse.json({ error: "Pickup, drop and travel date are required" }, { status: 400 });
    await getDb().execute("INSERT INTO enquiries (trip_type, pickup_city, drop_city, travel_date, passengers, status) VALUES (?, ?, ?, ?, ?, 'new')", [data.tripType || "one-way", data.pickup, data.drop, data.travelDate, Number(data.passengers || 1)]);
    return NextResponse.json({ ok: true });
  } catch (error) { console.error("Enquiry save failed", error); return NextResponse.json({ error: "Could not save enquiry" }, { status: 500 }); }
}

export async function GET() {
  if (!getSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const [rows] = await getDb().execute("SELECT id, trip_type, pickup_city, drop_city, travel_date, passengers, status, created_at FROM enquiries ORDER BY created_at DESC LIMIT 100");
  return NextResponse.json(rows);
}
