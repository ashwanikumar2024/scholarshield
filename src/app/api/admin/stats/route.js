import { NextResponse } from "next/server";
import { getAdminSessionUser } from "@/lib/adminAuth";
import { query } from "@/lib/db";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const [usersCount, last7days, loginSuccess, loginFailed] = await Promise.all([
      query(`SELECT COUNT(*)::int AS count FROM users`),
      query(
        `SELECT COUNT(*)::int AS count FROM users WHERE created_at >= NOW() - INTERVAL '7 days'`
      ),
      query(
        `SELECT COUNT(*)::int AS count FROM login_logs WHERE action = 'LOGIN' AND status = 'SUCCESS'`
      ),
      query(
        `SELECT COUNT(*)::int AS count FROM login_logs WHERE action = 'LOGIN' AND status = 'FAILED'`
      ),
    ]);

    const recentSignups = await query(
      `SELECT id, full_name, email, college, created_at
       FROM users ORDER BY created_at DESC LIMIT 5`
    );

    const recentActivity = await query(
      `SELECT id, user_id, email, action, status, logged_in_at
       FROM login_logs ORDER BY logged_in_at DESC LIMIT 10`
    );

    return NextResponse.json({
      totals: {
        totalUsers: usersCount.rows[0].count,
        newUsersLast7Days: last7days.rows[0].count,
        successfulLogins: loginSuccess.rows[0].count,
        failedLogins: loginFailed.rows[0].count,
      },
      recentSignups: recentSignups.rows,
      recentActivity: recentActivity.rows,
    });
  } catch (err) {
    console.error("Admin stats error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
