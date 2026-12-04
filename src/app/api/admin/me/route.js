import { NextResponse } from "next/server";
import { getAdminSessionUser } from "@/lib/adminAuth";

export async function GET() {
  const admin = await getAdminSessionUser();
  return NextResponse.json({ admin: admin || null });
}
