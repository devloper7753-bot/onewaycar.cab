import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { getSession } from "../../../../lib/auth";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!getSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData();
  const files = form.getAll("files").filter(value => value instanceof File) as File[];
  if (!files.length) return NextResponse.json({ error: "No images selected" }, { status: 400 });
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  const urls: string[] = [];
  for (const file of files) { if (!file.type.startsWith("image/")) continue; const ext = path.extname(file.name).toLowerCase() || ".png"; const filename = `${Date.now()}-${crypto.randomBytes(5).toString("hex")}${ext}`; await writeFile(path.join(uploadDir, filename), Buffer.from(await file.arrayBuffer())); urls.push(`/uploads/${filename}`); }
  return NextResponse.json({ ok: true, urls });
}
