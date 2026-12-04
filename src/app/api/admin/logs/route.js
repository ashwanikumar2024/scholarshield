import { NextResponse } from "next/server";
import { getAdminSessionUser } from "@/lib/adminAuth";
import { query } from "@/lib/db";

export async function GET(request) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const pageSize = 25;
    const offset = (page - 1) * pageSize;
    const action = (searchParams.get("action") || "").trim().toUpperCase();
    const status = (searchParams.get("status") || "").trim().toUpperCase();

    const conditions = [];
    const values = [];

    if (action && ["SIGNUP", "LOGIN"].includes(action)) {
      values.push(action);
      conditions.push(`action = $${values.length}`);
    }
    if (status && ["SUCCESS", "FAILED"].includes(status)) {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    values.push(pageSize, offset);
    const limitIndex = values.length - 1;
    const offsetIndex = values.length;

    const result = await query(
      `SELECT id, user_id, email, action, status, user_agent, logged_in_at
       FROM login_logs
       ${whereClause}
       ORDER BY logged_in_at DESC
       LIMIT $${limitIndex} OFFSET $${offsetIndex}`,
      values
    );

    const countResult = await query(
      `SELECT COUNT(*)::int AS count FROM login_logs ${whereClause}`,
      values.slice(0, conditions.length)
    );
    const totalCount = countResult.rows[0].count;

    return NextResponse.json({
      logs: result.rows,
      page,
      pageSize,
      totalCount,
      totalPages: Math.max(1, Math.ceil(totalCount / pageSize)),
    });
  } catch (err) {
    console.error("Admin logs error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
