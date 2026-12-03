import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { verifyPassword, createSessionToken, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";
    const userAgent = request.headers.get("user-agent") || "unknown";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const result = await query(
      `SELECT id, full_name, email, college, password_hash FROM users WHERE email = $1`,
      [email]
    );

    const user = result.rows[0];
    if (!user || !verifyPassword(password, user.password_hash)) {
      await query(
        `INSERT INTO login_logs (user_id, email, action, status, user_agent)
         VALUES ($1, $2, 'LOGIN', 'FAILED', $3)`,
        [user ? user.id : null, email, userAgent]
      );

      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await query(`UPDATE users SET last_login_at = NOW() WHERE id = $1`, [user.id]);
    await query(
      `INSERT INTO login_logs (user_id, email, action, status, user_agent)
       VALUES ($1, $2, 'LOGIN', 'SUCCESS', $3)`,
      [user.id, user.email, userAgent]
    );

    const token = createSessionToken(user);
    const response = NextResponse.json({
      message: "Signed in successfully!",
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        college: user.college,
      },
    });

    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
