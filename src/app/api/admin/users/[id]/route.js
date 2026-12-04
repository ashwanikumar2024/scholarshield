import { NextResponse } from "next/server";
import { getAdminSessionUser } from "@/lib/adminAuth";
import { query } from "@/lib/db";

export async function GET(request, { params }) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { id } = await params;
    const userResult = await query(
      `SELECT id, full_name, email, college, created_at, last_login_at
       FROM users WHERE id = $1`,
      [id]
    );

    if (userResult.rows.length === 0) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const logsResult = await query(
      `SELECT id, action, status, user_agent, logged_in_at
       FROM login_logs WHERE user_id = $1
       ORDER BY logged_in_at DESC LIMIT 50`,
      [id]
    );

    return NextResponse.json({
      user: userResult.rows[0],
      logs: logsResult.rows,
    });
  } catch (err) {
    console.error("Admin user detail error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { id } = await params;
    const result = await query(`DELETE FROM users WHERE id = $1 RETURNING id`, [id]);

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "User deleted successfully." });
  } catch (err) {
    console.error("Admin user delete error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
