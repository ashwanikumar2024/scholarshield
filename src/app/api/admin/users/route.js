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
    const search = (searchParams.get("search") || "").trim();
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const pageSize = 20;
    const offset = (page - 1) * pageSize;

    let rows, totalCount;

    if (search) {
      const likeTerm = `%${search}%`;
      const result = await query(
        `SELECT id, full_name, email, college, created_at, last_login_at
         FROM users
         WHERE full_name ILIKE $1 OR email ILIKE $1 OR college ILIKE $1
         ORDER BY id DESC
         LIMIT $2 OFFSET $3`,
        [likeTerm, pageSize, offset]
      );
      rows = result.rows;

      const countResult = await query(
        `SELECT COUNT(*)::int AS count FROM users
         WHERE full_name ILIKE $1 OR email ILIKE $1 OR college ILIKE $1`,
        [likeTerm]
      );
      totalCount = countResult.rows[0].count;
    } else {
      const result = await query(
        `SELECT id, full_name, email, college, created_at, last_login_at
         FROM users ORDER BY id DESC LIMIT $1 OFFSET $2`,
        [pageSize, offset]
      );
      rows = result.rows;

      const countResult = await query(`SELECT COUNT(*)::int AS count FROM users`);
      totalCount = countResult.rows[0].count;
    }

    return NextResponse.json({
      users: rows,
      page,
      pageSize,
      totalCount,
      totalPages: Math.max(1, Math.ceil(totalCount / pageSize)),
    });
  } catch (err) {
    console.error("Admin users list error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
